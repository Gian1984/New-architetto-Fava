import { photoFull, photoOg } from '~/utils/photo'

export const SITE_NAME = 'Claudio Fava Architetto'

export const BUSINESS = {
    address: 'Corso Filippo Turati 19/bis, 10128 Torino',
    street: 'Corso Filippo Turati 19/bis',
    postalCode: '10128',
    city: 'Torino',
    phone: '+39 328 864 8607',
    phoneHref: 'tel:+393288648607',
    email: 'info@favaclaudio.com',
    vat: '10620700012',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Claudio+Fava+Architetto%2C+Corso+Filippo+Turati+19%2Fbis%2C+10128+Torino',
    facebook: 'https://www.facebook.com/claudiofava.arch',
    instagram: 'https://www.instagram.com/claudiofava.arch/',
    pinterest: 'https://www.pinterest.it/cfava1949/'
}

/** Indirizzi assoluti: file così come sono, pagine sempre con la barra finale */
export function useSite() {
    const root = String(useRuntimeConfig().public.siteUrl || 'https://www.favaclaudio.com').replace(/\/+$/, '')
    const abs = (path: string) => /^https?:/.test(path) ? path : root + encodeURI(path)
    const page = (path: string) => `${root}${path.replace(/\/+$/, '')}/`
    return { root, abs, page, orgId: `${root}/#studio` }
}

type PageSeo = {
    title: string
    description: string
    path: string
    image: string
    type?: 'website' | 'article'
    /** Dati strutturati della pagina */
    graph?: Record<string, any>[]
    /** Percorso dopo la Home, es. [['Progetti', '/projects'], ['Dante', '/projects/x']] */
    breadcrumb?: [string, string][]
}

/** Titolo, anteprime social, canonical e dati strutturati di una pagina */
export function usePageSeo(o: PageSeo) {
    const { abs, page } = useSite()
    const url = page(o.path)
    const image = abs(photoOg(o.image))

    useSeoMeta({
        title: o.title,
        description: o.description,
        ogTitle: o.title,
        ogDescription: o.description,
        ogType: o.type ?? 'website',
        ogUrl: url,
        ogSiteName: SITE_NAME,
        ogLocale: 'it_IT',
        ogImage: image,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        twitterCard: 'summary_large_image',
        twitterTitle: o.title,
        twitterDescription: o.description,
        twitterImage: image
    })

    const graph = [...(o.graph ?? [])]
    if (o.breadcrumb) {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: ([['Home', '/'], ...o.breadcrumb] as [string, string][]).map(([name, path], i) => ({
                '@type': 'ListItem', position: i + 1, name, item: page(path)
            }))
        })
    }

    useHead({
        link: [{ rel: 'canonical', href: url }],
        script: graph.length
            ? [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }]
            : []
    })
}

/** Dati strutturati di un progetto o articolo del registro, con indirizzi completi */
export function useEntryGraph(data: Record<string, any> | undefined, path: string) {
    if (!data) return []
    const { abs, page, orgId } = useSite()
    const { '@context': _c, breadcrumb: _b, author, image, ...rest } = data
    return [{
        ...rest,
        url: page(path),
        mainEntityOfPage: page(path),
        image: [image].flat().filter(Boolean).map((src: string) => abs(photoFull(src))),
        ...(author ? { author: { '@type': 'Organization', '@id': orgId, name: SITE_NAME } } : {})
    }]
}
