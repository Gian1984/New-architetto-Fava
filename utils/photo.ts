import manifest from './imageManifest.json'

type Photo = { base: string; width: number; height: number; widths: number[] }
const photos = manifest as Record<string, Photo>

const url = (p: Photo, w: number) => `/img/_opt/${p.base}-${w}.webp`

/** Dimensioni, src e srcset di una foto (creati da scripts/images.mjs) */
export function photoSet(src: string) {
    const p = photos[src]
    if (!p) return null
    const fallback = p.widths.find(w => w >= 1280) ?? p.widths.at(-1)!
    return {
        width: p.width,
        height: p.height,
        src: url(p, fallback),
        srcset: p.widths.map(w => `${url(p, w)} ${w}w`).join(', ')
    }
}

/** Versione più grande, per lo zoom (fino a 3840 px) */
export function photoFull(src: string) {
    const p = photos[src]
    return p ? url(p, p.widths.at(-1)!) : src
}

/** Anteprima 1200x630 per i social */
export function photoOg(src: string) {
    const p = photos[src]
    return p ? `/img/_opt/${p.base}-og.jpg` : src
}

/** `sizes` per una foto che riempie un riquadro alto quanto lo schermo (object-cover) */
export function coverSizes(src: string) {
    const p = photos[src]
    const ratio = p ? p.width / p.height : 1.5
    return `(max-width: 767px) ${Math.round(ratio * 65)}vh, max(100vw, ${Math.round(ratio * 100)}vh)`
}
