// Crea le versioni ridimensionate delle foto usate nel sito (public/img/_opt).
// Gli originali stanno in photos/ e non vengono pubblicati: nel codice "/img/a.jpg" è photos/a.jpg.
// Scrive anche il manifest con dimensioni e larghezze disponibili.
// Gira da solo prima di dev, build e generate; rifà solo ciò che è cambiato.
import { copyFile, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [640, 1280, 1920, 2560, 3840]
const MAX = WIDTHS.at(-1)
const QUALITY = 85
const ORIGINALS = 'photos'
const OUT = 'public/img/_opt'
const MANIFEST = 'utils/imageManifest.json'
const SOURCES = ['components', 'pages', 'utils', 'layouts']

const mtime = f => stat(f).then(s => s.mtimeMs, () => 0)

const used = new Set()
const social = new Set() // foto usate come anteprima quando si condivide un link
for (const dir of SOURCES) {
  for (const f of await readdir(dir, { recursive: true })) {
    if (!/\.(vue|ts)$/.test(f)) continue
    const text = await readFile(path.join(dir, f), 'utf8')
    for (const m of text.matchAll(/\/img\/(?!_opt)[^"'`)\n]+?\.(?:jpe?g|png|webp)/g)) used.add(m[0])
    for (const m of text.matchAll(/\b(?:ogImage|image): ['"](\/img\/[^'"]+)['"]/g)) social.add(m[1])
  }
}

const manifest = {}
let created = 0

async function processImage(src) {
  const file = path.join(ORIGINALS, src.slice('/img/'.length))
  const srcTime = await mtime(file)
  if (!srcTime) throw new Error(`Immagine mancante: ${src}`)

  const meta = await sharp(file).metadata()
  const { width, height } = meta.autoOrient ?? meta
  const base = src.slice('/img/'.length).replace(/\.(\w+)$/, '-$1').replace(/[^\w/-]+/g, '_')
  const top = Math.min(width, MAX)
  const widths = [...WIDTHS.filter(w => w < top), top]

  for (const w of widths) {
    const out = path.join(OUT, `${base}-${w}.webp`)
    if (await mtime(out) > srcTime) continue
    await mkdir(path.dirname(out), { recursive: true })
    const buf = await sharp(file).autoOrient().resize({ width: w })
      .webp({ quality: QUALITY, smartSubsample: true, effort: 4 }).toBuffer()
    // A grandezza piena, se l'originale webp è già più leggero si tiene quello
    if (w === width && meta.format === 'webp' && (await stat(file)).size <= buf.length) await copyFile(file, out)
    else await writeFile(out, buf)
    created++
  }

  // Anteprima 1200x630 per i social (le copertine verticali restano intere su bianco)
  const og = path.join(OUT, `${base}-og.jpg`)
  if (social.has(src) && await mtime(og) <= srcTime) {
    await sharp(file).autoOrient()
      .resize(1200, 630, { fit: height > width ? 'contain' : 'cover', background: '#fff' })
      .flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(og)
    created++
  }
  manifest[src] = { base, width, height, widths }
}

const queue = [...used].sort()
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
  while (queue.length) await processImage(queue.shift())
}))

const json = JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 1) + '\n'
if (await readFile(MANIFEST, 'utf8').catch(() => '') !== json) await writeFile(MANIFEST, json)
console.log(`[immagini] ${used.size} foto, ${created} file creati`)
