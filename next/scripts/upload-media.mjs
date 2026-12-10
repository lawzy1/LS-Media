// Usage: node scripts/upload-media.mjs [--dry-run] [--out=DIR]
// --out=DIR writes the processed files to DIR (same keys) instead of uploading: serve DIR locally to stand in for R2.
// Uploads ../public/{assets,virtual-tour} to R2 under the same keys. Images are resized to max 2000px
// (360 tour images 4096px; other images 1400px) and re-encoded as WebP, keeping the original key so no code path changes;
// Content-Type says image/webp. Video is uploaded unchanged. Existing keys are skipped.
// Env: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';
import sharp from 'sharp';
import { S3Client, PutObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';

const outArg = process.argv.find((a) => a.startsWith('--out='));
const outDir = outArg && outArg.slice(6);
const dry = process.argv.includes('--dry-run') || Boolean(outDir);
const root = new URL('../../public/', import.meta.url).pathname;
const dirs = ['assets', 'virtual-tour'];
const IMG = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const TYPES = { '.mp4': 'video/mp4', '.pdf': 'application/pdf' };

const s3 = dry
  ? null
  : new S3Client({
      region: 'auto',
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY },
    });
const Bucket = process.env.R2_BUCKET;

const files = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : [join(d, f)]));
const exists = async (Key) => {
  try {
    await s3.send(new HeadObjectCommand({ Bucket, Key }));
    return true;
  } catch {
    return false;
  }
};

let before = 0, after = 0;
for (const dir of dirs) {
  for (const file of files(join(root, dir))) {
    const Key = relative(root, file);
    const ext = extname(file).toLowerCase();
    let Body, ContentType;
    if (IMG.has(ext)) {
      // Hero covers stay sharp (2000px); card and gallery images are shown small, so 1400px at lower quality is plenty.
      const hero = /^(cover|cover photo|cover-photo|landing-hero-cover)\.(png|jpg)$/i.test(basename(file));
      const width = dir === 'virtual-tour' ? 4096 : hero ? 2000 : 1400;
      Body = await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: dir === 'virtual-tour' || hero ? 80 : 72 }).toBuffer();
      ContentType = 'image/webp';
    } else if (TYPES[ext]) {
      Body = readFileSync(file);
      ContentType = TYPES[ext];
    } else continue;
    // Hero covers also get -800 and -1400 variants (key.ext -> key-800.webp) for srcset.
    const variants = [];
    if (IMG.has(ext) && /^(cover|cover photo|cover-photo|landing-hero-cover)\.(png|jpg)$/i.test(basename(file))) {
      for (const w of [800, 1400]) {
        variants.push({
          Key: Key.replace(/\.[^.]+$/, `-${w}.webp`),
          Body: await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer(),
        });
      }
    }
    before += statSync(file).size;
    after += Body.length;
    for (const v of variants) after += v.Body.length;
    if (outDir) {
      for (const v of [{ Key, Body }, ...variants]) {
        const dest = join(outDir, v.Key);
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, v.Body);
      }
    }
    if (dry) continue;
    for (const v of variants) {
      if (!(await exists(v.Key))) await s3.send(new PutObjectCommand({ Bucket, Key: v.Key, Body: v.Body, ContentType: 'image/webp', CacheControl: 'public, max-age=31536000, immutable' }));
    }
    if (await exists(Key)) { console.log('skip', Key); continue; }
    await s3.send(new PutObjectCommand({ Bucket, Key, Body, ContentType, CacheControl: 'public, max-age=31536000, immutable' }));
    console.log('uploaded', Key, Body.length);
  }
}
console.log(`${dry ? 'dry run: ' : ''}${(before / 1e6).toFixed(0)}MB -> ${(after / 1e6).toFixed(0)}MB`);
