export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },

    app: {
        head: {
            htmlAttrs: {
                lang: 'it'
            },
            link: [
                { rel: 'icon', href: '/favicon.ico' },
                { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
            ]
        }
    },

    // Link interni con la barra finale: evita un redirect a ogni pagina
    experimental: {
        defaults: {
            nuxtLink: { trailingSlash: 'append' }
        }
    },

    postcss: {
        plugins: {
            tailwindcss: {},
            autoprefixer: {}
        }
    },

    runtimeConfig: {
        public: {
            emailjsServiceId: process.env.NUXT_PUBLIC_EMAILJS_SERVICE_ID,
            emailjsTemplateId: process.env.NUXT_PUBLIC_EMAILJS_TEMPLATE_ID,
            emailjsPublicKey: process.env.NUXT_PUBLIC_EMAILJS_PUBLIC_KEY,
            siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.favaclaudio.com/'
        }
    },

    modules: [
        '@nuxt/scripts',
        '@nuxtjs/tailwindcss',
        '@nuxtjs/sitemap',
        '@nuxtjs/robots'
    ],

    site: {
        url: 'https://www.favaclaudio.com/',
        trailingSlash: true
    },

    sitemap: {
        defaults: {
            changefreq: 'weekly',
            priority: 0.7
        }
    },

    robots: {
        sitemap: ['https://www.favaclaudio.com/sitemap.xml'],
        groups: [
            {
                userAgent: '*',
                allow: ['/']
            }
        ]
    }

})

