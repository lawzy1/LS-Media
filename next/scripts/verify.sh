#!/bin/sh
# Build, serve on :3111, run check-seo, always stop the server.
cd "$(dirname "$0")/.." || exit 1
lsof -ti:3111 | xargs kill 2>/dev/null
NEXT_PUBLIC_MEDIA_URL=https://media.example.test NEXT_PUBLIC_SITE_URL=http://localhost:3111 npm run build >/tmp/next-build.log 2>&1 || { tail -30 /tmp/next-build.log; exit 1; }
PORT=3111 npm start >/tmp/next-start.log 2>&1 &
sleep 5
NEXT_PUBLIC_MEDIA_URL=https://media.example.test NEXT_PUBLIC_SITE_URL=http://localhost:3111 node scripts/check-seo.mjs http://localhost:3111; rc=$?
lsof -ti:3111 | xargs kill 2>/dev/null
exit $rc
