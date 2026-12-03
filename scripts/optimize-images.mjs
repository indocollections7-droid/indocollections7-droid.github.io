// Shrinks photos in public/images so the website loads faster.
// Usage (in the project folder):  npm install --no-save sharp   then   node scripts/optimize-images.mjs
// Originals are copied to originals-backup/ before anything is replaced. JPG/PNG only; SVG is skipped.
import { promises as fs } from 'fs'
import path from 'path'
import sharp from 'sharp'

const ROOT = 'public/images'
const BACKUP = 'originals-backup/images'
const MAX_LANDSCAPE = 1920 // widest a landscape photo needs to be
const MAX_PORTRAIT = 1080  // widest a portrait photo needs to be
const QUALITY = 80

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else yield p
  }
}

let saved = 0
for await (const file of walk(ROOT)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue
  const before = (await fs.stat(file)).size
  const m = await sharp(file).metadata()
  const swap = (m.orientation ?? 1) >= 5
  const w = swap ? m.height : m.width, h = swap ? m.width : m.height
  let pipe = sharp(file).rotate().resize({ width: w < h ? MAX_PORTRAIT : MAX_LANDSCAPE, withoutEnlargement: true })
  pipe = /\.png$/i.test(file) ? pipe.png({ compressionLevel: 9, palette: true }) : pipe.jpeg({ quality: QUALITY, mozjpeg: true })
  const buf = await pipe.toBuffer()
  if (buf.length >= before) { console.log('skip (already small):', file); continue }
  const backup = path.join(BACKUP, path.relative(ROOT, file))
  await fs.mkdir(path.dirname(backup), { recursive: true })
  await fs.copyFile(file, backup)
  await fs.writeFile(file, buf)
  saved += before - buf.length
  console.log(`${file}: ${(before / 1024).toFixed(0)} KB -> ${(buf.length / 1024).toFixed(0)} KB`)
}
console.log(`Done. Saved ${(saved / 1024 / 1024).toFixed(1)} MB. Originals are in ${BACKUP}`)
