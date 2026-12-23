// La galleria si carica quando il browser è libero, per non rallentare la pagina.
// Il bind è unico e delegato: vale anche per le foto delle pagine aperte in seguito.
export default defineNuxtPlugin((nuxtApp) => {
    let fancybox: { close: () => void } | undefined

    nuxtApp.hook('app:mounted', () => {
        onNuxtReady(async () => {
            const [{ Fancybox }] = await Promise.all([
                import('@fancyapps/ui'),
                import('@fancyapps/ui/dist/fancybox/fancybox.css')
            ])
            Fancybox.bind('[data-fancybox]', { groupAll: true, hideScrollbar: false } as any)
            fancybox = Fancybox
        })
    })

    useRouter().beforeEach(() => { fancybox?.close() })
})
