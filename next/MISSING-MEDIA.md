# Missing media (placeholders show a numbered box until these exist)

Drop files into `next/public/media/assets/` with these exact names, then the box disappears on its own.

| Slot | File | Where |
|---|---|---|
| 1 | `photo-01-before.jpg` | Services > Photo & Video Editing carousel |
| 1 | `photo-01-after.jpg` | same |
| 4 | `photo-04-before.jpg` | same (`photo-04-after.jpg` already exists) |

Order page, "Choose interior style" cards (3D Interior Render):

| Style | File | Notes |
|---|---|---|
| Modern | `Interior Rendering.jpg` | exact name the code expects (capital I and R, with a space); currently blank |
| Rustic | any image (suggest `style-rustic.jpg`) | code points to an Unsplash URL that fails to load; send an image and the config in `src/config/orderConfig.ts` gets switched to the local file |

Also pending:
- Architectural animation video (Services page): currently plays `ls-media-hero.mp4` as a stand-in.
- Slides 2 and 3 are fine (`slide-02-*`, `photo-03-*`).
