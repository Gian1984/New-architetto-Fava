<!-- pages/index.vue -->
<template>
    <!-- HERO -->
    <div id="home" class="relative min-h-screen bg-white">
        <div class="hero-fade">
          <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gray-100" />
          <div class="mx-auto">
            <div class="relative shadow-xl sm:overflow-hidden min-h-screen">
              <div class="absolute inset-0">
                <SiteImage
                    class="hero-photo w-full h-full object-cover"
                    :src="HERO"
                    :alt="imageAlts[HERO]"
                    :sizes="coverSizes(HERO)"
                    eager
                />
              </div>

              <!-- Overlay: bottom-right -->
              <div class="relative min-h-screen px-4 sm:px-6 lg:px-8">
                <div class="pt-10 sm:pt-14 flex justify-center">
                  <h1 class="text-center text-xl text-black lg:mb-10 py-20">
                    ARCHITETTURA<span class="text-white">&</span>INTERIOR DESIGN<span class="sr-only"> a Torino</span>
                  </h1>
                </div>

                <div
                    class="absolute bottom-6 right-4 sm:bottom-10 sm:right-10 max-w-sm md:max-w-xs lg:max-w-screen-sm xl:max-w-screen-sm w-[92%] sm:w-auto"
                >
                  <div class="bg-white/50 p-2 lg:ml-12">
                    <p class="pt-1 md:text-l lg:text-3xl text-grey-500 sm:max-w-3xl text-left font-medium">
                      Progettiamo spazi su misura dalla forte identità, coniugando estetica ed esigenze del cliente
                    </p>
                    <div class="text-right">
                      <button
                          class="mt-2 md:mt-24 lg:mt-44 mb-2 bg-white ml-auto hover:bg-gray-700 hover:text-white text-sm sm:text-lg text-black font-medium py-1 px-2 rounded-full flex items-center opacity-50"
                          @click="scrollToId('formCont')"
                      >
                        <span class="px-1 py-0.5 uppercase">prenota la tua consulenza gratuita</span>
                        <svg class="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path
                              fill-rule="evenodd"
                              d="M10.293 15.707a1 1 0 010-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                              clip-rule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <!-- /Overlay -->
            </div>
          </div>
        </div>
    </div>


    <!-- BLOCCHI COVER -->
    <SectionCover
        img="/img/casagramsci/01.webp"
        title="CASA GRAMSCI"
        text="55 mq riconfigurati puntando su arredi su misura, materiali naturali e con un progetto che lascia in comunicazione gli ambienti."
        :to="`/projects/casa-gramsci`"
    />
    <SectionCover
        img="/img/PRO_7700.webp"
        alt="Casa Rivoli: soggiorno con poltrone verdi, camino e parquet in rovere sbiancato"
        pretitle="FOCUS ON:"
        title="CASA RIVOLI"
        text="Il contrasto bianco e legno diventa il segno di continuità degli ambienti."
        :to="`/projects/casa-rivoli`"
    />
    <SectionCover
        img="/img/PRO_7942.webp"
        alt="Uffici Telecontrol a Rivoli: corridoio con pannelli in lamiera forata"
        title="IL PROGETTO DEGLI SPAZI"
        text="Progettiamo spazi dalla forte identità coniugando estetica ed esigenze del cliente."
        :to="`/projects/sala-centrale-operativa-telecontrol`"
    />
    <SectionCover
        img="/img/dante/PR_R0550 copy-min.webp"
        title="PROGETTI SU MISURA"
        text="Attraverso la ricerca di nuove forme, materiali e tecniche."
        :to="`/projects/project_dante`"
    />
    <SectionCover
        img="/img/foto-LORA.webp"
        alt="Interni del locale L'Oragiusta a Moncalieri"
        title="LA CURA DEL DETTAGLIO"
        text="Disegniamo arredi personalizzati studiando ogni particolare."
        :to="`/projects/oragiusta-moncalieri`"
    />

    <!-- TEAM -->
    <div class="bg-white">
      <div class="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-12">
        <div class="space-y-12">
          <div class="space-y-5 mx-auto text-center max-w-7xl">
            <h2 id="profilo" class="text-xl mx-auto max-w-full text-center text-gray-900 tracking-tight border-b border-black leading-10">
              CHI SIAMO
            </h2>
            <p class="text-gray-900 max-w-3xl mx-auto">
              Un team di architetti con sede a Torino che si occupa di progettazione architettonica a diversi livelli, dall'interior design al recupero dell'esistente, fino a edifici ex-novo.
            </p>
          </div>

          <ul role="list" class="space-y-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0 lg:grid-cols-2 lg:gap-24">
            <li v-for="person in team" :key="person.name" class="py-10 px-6 bg-gray-200 text-center xl:px-10 xl:text-left">
              <div class="space-y-6 xl:space-y-10">
                <SiteImage class="mx-auto h-56 w-56 xl:w-80 xl:h-80 object-cover" :src="person.imageSrc" :alt="person.imageAlt" sizes="480px" />
                <div class="space-y-2 xl:flex xl:items-center xl:justify-between">
                  <div class="font-medium text-lg leading-6 space-y-1">
                    <h3 class="text-xl text-black">{{ person.name }}</h3>
                    <p class="text-indigo-400 pb-6">{{ person.role }}</p>
                    <p class="hidden lg:block text-base font-light text-gray-700 text-left">
                      {{ person.description }}
                    </p>
                    <p class="lg:hidden text-base font-light text-gray-700 text-left border-b border-gray-700 pt-2 pb-2">
                      {{ person.description }}
                    </p>
                  </div>
                  <ul role="list" class="flex justify-center space-x-5 pl-2 mt-4">
                    <li>
                      <a :href="person.linkedinUrl" class="text-gray-400 hover:text-blue-700" target="_blank" rel="noopener">
                        <span class="sr-only">LinkedIn</span>
                        <svg class="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clip-rule="evenodd" />
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- PROGETTI -->
    <div class="bg-white pb-5" id="progetti">
      <div class="max-w-7xl mx-auto py-12 px-4 sm:py-10 sm:px-6 lg:px-12">
        <div class="mx-auto py-3 text-center lg:py-3">
          <h2 class="max-w-full border-b border-black text-xl text-gray-700 sm:max-w-7xl mx-auto leading-10">PROGETTI</h2>
        </div>

        <div class="mt-6 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-12">
          <article v-for="p in projects" :key="p.slug" class="group relative">
            <NuxtLink :to="`/projects/${p.slug}`">
              <!-- RATIO 4:3 -->
              <div class="relative w-full overflow-hidden group-hover:opacity-80" style="padding-bottom:75%">
                <SiteImage
                    :src="p.cover"
                    :alt="imageAlts[p.cover] ?? p.title"
                    class="absolute inset-0 h-full w-full object-center object-cover"
                    sizes="(min-width: 640px) 32vw, 100vw"
                />
              </div>
            </NuxtLink>
            <p class="mt-2 text-sm text-gray-700">
              <NuxtLink :to="`/projects/${p.slug}`" class="inline-flex items-center uppercase text-black rounded-full p-1 pr-2 sm:text-xs lg:text-sm xl:text-base hover:text-gray-500">
                {{ p.title }}
              </NuxtLink>
            </p>
          </article>
        </div>
      </div>
    </div>

    <!-- GALLERY -->
    <div class="bg-white">
      <div class="max-w-7xl mx-auto py-12 text-center px-4 lg:py-12 sm:px-6 lg:px-12">
        <div class="space-y-4 sm:space-y-12">
          <h2 id="gallery" class="max-w-full border-b border-black text-xl text-gray-700 sm:max-w-7xl mx-auto leading-10">GALLERY</h2>
        </div>
      </div>
    </div>

    <div class="bg-white relative overflow-hidden">
      <div class="gallery-wrap">
        <div v-for="src in gallery" :key="src" class="item">
          <SiteImage class="h-full w-full object-cover" :src="src" :alt="imageAlts[src] ?? ''" sizes="(max-width: 736px) 100vw, max(65vw, 105vh)" />
        </div>
      </div>
    </div>

    <!-- PRESS -->
    <div class="bg-white" id="press">
      <div class="mx-auto py-12 px-4 sm:px-6 lg:px-8 lg:py-12">
        <div>
          <div class="space-y-5 mx-auto text-center max-w-7xl sm:px-6 lg:px-12 px-4">
            <h2 class="text-xl mx-auto text-center max-w-full border-b border-black text-gray-900 tracking-tight leading-10">
              PRESS
            </h2>
          </div>

          <ul role="list" class="space-y-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0 lg:grid-cols-3 lg:gap-12 max-w-7xl mx-auto">
            <li v-for="a in articles" :key="a.slug" class="py-10 px-6 text-center xl:px-10 xl:text-left">
              <div class="space-y-6 xl:space-y-10">
                <div class="center">
                  <div class="page">
                    <NuxtLink :to="`/articles/${a.slug}`">
                      <SiteImage
                          class="mx-auto h-auto w-52 xl:w-52 xl:h-auto shadow"
                          :src="a.cover"
                          :alt="a.title"
                          sizes="208px"
                      />
                    </NuxtLink>
                  </div>
                </div>
                <div class="space-y-2">
                  <div class="font-medium text-lg leading-6 space-y-1 text-center">
                    <NuxtLink :to="`/articles/${a.slug}`" class="text-gray-500 hover:text-gray-700">
                      <!-- usa titleHtml se presente, altrimenti fallback su title -->
                      <h3 v-if="a.titleHtml" class="max-w-lg text-xl font-light text-black sm:max-w-3xl mx-auto" v-html="a.titleHtml" />
                      <h3 v-else class="max-w-lg text-xl text-black sm:max-w-3xl mx-auto">
                        {{ a.title }}
                      </h3>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </li>
          </ul>

        </div>
      </div>
    </div>

    <!-- CONTATTI -->
    <ContactForm id="formCont" />
</template>

<script setup lang="ts">
import ContactForm from '~/components/forms/ContactForm.vue'
import SectionCover from '~/components/sections/SectionCover.vue'
import { publicProjects } from '~/utils/projectRegistry'
import { publicArticles } from '~/utils/articleRegistry'
import { imageAlts } from '~/utils/imageAlts'
import { coverSizes, photoFull } from '~/utils/photo'

const HERO = '/img/PaintIt/SantAmbrogio_21bis.webp'
const gallery = [
  '/img/loragiusta/foto-3-scaled.jpg',
  '/img/PRO_7701.jpg',
  '/img/PRO_7943.jpg',
  '/img/loragiusta/foto-2-scaled.jpg',
  '/img/casagramsci/11.webp'
]

const { abs, page, orgId } = useSite()

// registri
const projects = publicProjects()
const articles = publicArticles()

// team
type TeamMember = {
  name: string; role: string; imageSrc: string; imageAlt: string; description: string; linkedinUrl: string
}
const team: TeamMember[] = [
  {
    name: 'Claudio Fava',
    role: 'Architetto',
    imageSrc: '/img/2013-07-16-B-N-low.jpg',
    imageAlt: 'Ritratto dell’architetto Claudio Fava',
    description:
        'Nasce a Torino nel 1984. Si laurea presso la Facoltà di Architettura del Politecnico di Torino nel 2010, dopo un tirocinio presso lo studio milanese Claudio Bellini Design+Design. Inizia il suo percorso, collaborando con lo Studio Neirotti di Vinovo e lo studio LSB architetti associati per cui lavora in pianta stabile per due anni e dove ha modo di accrescere le proprie conoscenze lavorando su progetti in diversi ambiti. Nel 2014 inizia la sua attività da libero professionista, iniziando importanti collaborazioni con arch. Giorgio Fava, arch. Paolo Neirotti e Sceg Architetti.',
    linkedinUrl: 'https://www.linkedin.com/in/claudio-fava-7ab95015/'
  },
  {
    name: 'Giorgio Fava',
    role: 'Architetto',
    imageSrc: '/img/giocut.jpg',
    imageAlt: 'Ritratto dell’architetto Giorgio Fava',
    description:
        'Laureato presso la Facoltà di Architettura del Politecnico di Torino, sperimenta esperienze lavorative diverse in ambito teatrale ed artistico presso Teatro Regio di Torino, Steve McCurry Studio di New York, MOdenArte Gallery di Boca Raton, Florida. Dal 2007 lavora in pianta stabile presso Cantieri Navali Sanlorenzo prima come architetto di commessa e dal 2014 come Project Manager per il design di interni di motor yachts dai 30 ai 40 metri.',
    linkedinUrl: 'https://www.linkedin.com/in/giorgio-fava-5730b234/'
  }
]

usePageSeo({
  title: 'Claudio Fava Architetto a Torino — Ristrutturazioni e Interior Design',
  description: 'Studio di architettura a Torino: ristrutturazioni, interior design e arredi su misura per case, uffici e locali. Richiedi una consulenza gratuita.',
  path: '/',
  image: '/img/PaintIt/SantAmbrogio_01b.webp',
  graph: [
    { '@type': 'WebSite', '@id': `${page('/')}#website`, name: SITE_NAME, url: page('/'), inLanguage: 'it-IT', publisher: { '@id': orgId } },
    {
      '@type': 'ProfessionalService',
      '@id': orgId,
      name: SITE_NAME,
      description: 'Studio di architettura con sede a Torino: interior design, recupero dell’esistente, arredi su misura e nuove costruzioni.',
      url: page('/'),
      logo: abs(photoFull('/img/logo_black.png')),
      image: abs(photoFull('/img/PaintIt/SantAmbrogio_01b.webp')),
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      vatID: `IT${BUSINESS.vat}`,
      address: { '@type': 'PostalAddress', streetAddress: BUSINESS.street, postalCode: BUSINESS.postalCode, addressLocality: BUSINESS.city, addressRegion: 'TO', addressCountry: 'IT' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Torino' },
      knowsAbout: ['Ristrutturazioni', 'Interior design', 'Arredi su misura', 'Recupero edilizio', 'Retail design'],
      founder: {
        '@type': 'Person',
        name: 'Claudio Fava',
        jobTitle: 'Architetto',
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Politecnico di Torino' },
        sameAs: 'https://www.linkedin.com/in/claudio-fava-7ab95015/'
      },
      sameAs: [BUSINESS.facebook, BUSINESS.instagram, BUSINESS.pinterest]
    }
  ]
})

// helper
function scrollToId(id: string) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}
</script>


<style scoped>

#home {
  isolation: isolate; /* forza il contesto di stacking */
}
/* Dissolvenza iniziale. Parte da .01 e non da 0 così il browser considera la foto già visibile */
.hero-fade { animation: hero-fade 1.5s cubic-bezier(.215,.61,.355,1) both; }
.hero-photo { animation: hero-photo 1.5s cubic-bezier(.215,.61,.355,1) both; }
@keyframes hero-fade { from { opacity:.01; } }
@keyframes hero-photo { from { transform:scale(1.05); filter:blur(6px); } }
@media (prefers-reduced-motion: reduce){
  .hero-fade, .hero-photo { animation:none; }
  .item { transition:none; }
}
.gallery-wrap { display:flex; flex-direction:row; width:100%; height:70vh; }
.item { flex:1; min-width:0; min-height:0; height:100%; overflow:hidden; transition:flex .8s ease; }
.item:hover { flex:7; }
@media (max-width: 736px){
  .gallery-wrap { flex-direction:column; }
}
</style>

