<template>
  <!-- Banner -->
  <div
      v-if="mounted && !decision"
      class="fixed inset-x-0 bottom-0 z-50 border-t border-gray-800 bg-gray-900/95 text-white backdrop-blur"
      role="dialog"
      aria-labelledby="cookie-title"
  >
    <div class="mx-auto max-w-7xl p-4 md:p-5">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <!-- Testo -->
        <div class="text-sm leading-6 md:max-w-3xl">
          <p id="cookie-title" class="font-semibold tracking-wide">Cookie & Privacy</p>
          <p class="text-gray-300">
            Utilizziamo solo cookie tecnici essenziali e, con il tuo consenso, cookie di
            statistica e di marketing. Puoi gestire le preferenze qui sotto. Maggiori
            dettagli nella
            <NuxtLink to="/privacy-policy" class="text-white underline hover:text-gray-300">
              Privacy Policy
            </NuxtLink>.
          </p>

          <div class="mt-3 flex flex-wrap gap-6">
            <label class="flex items-center gap-2 text-xs text-gray-300">
              <input type="checkbox" checked disabled class="h-4 w-4 rounded border-gray-600 bg-gray-800" />
              Essenziali (sempre attivi)
            </label>

            <label class="flex items-center gap-2 text-xs text-gray-300">
              <input type="checkbox" v-model="prefs.analytics" class="h-4 w-4 rounded border-gray-600 bg-gray-800" />
              Statistica (Analytics)
            </label>

            <label class="flex items-center gap-2 text-xs text-gray-300">
              <input type="checkbox" v-model="prefs.ads" class="h-4 w-4 rounded border-gray-600 bg-gray-800" />
              Marketing / Personalizzazione
            </label>
          </div>
        </div>

        <!-- Azioni: tre pulsanti identici, come chiede il Garante (stessa dimensione, enfasi e colore) -->
        <div class="grid w-full grid-cols-3 gap-2 md:w-auto md:shrink-0">
          <button
              type="button"
              class="rounded px-3 py-2 text-sm font-medium whitespace-nowrap bg-white text-gray-900 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              @click="rejectAll"
          >
            Rifiuta
          </button>
          <button
              type="button"
              class="rounded px-3 py-2 text-sm font-medium whitespace-nowrap bg-white text-gray-900 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              @click="save"
          >
            Salva
          </button>
          <button
              type="button"
              class="rounded px-3 py-2 text-sm font-medium whitespace-nowrap bg-white text-gray-900 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              @click="acceptAll"
          >
            Accetta tutto
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Floating button to reopen -->
  <button
      v-if="mounted && decision"
      @click="resetConsent"
      class="fixed bottom-4 left-4 z-50 rounded-full bg-gray-800 p-1 shadow-lg ring-1 ring-black/10 hover:bg-gray-700"
      title="Modifica preferenze cookie"
      aria-label="Modifica preferenze cookie"
  >
    <!-- Cookie SVG -->
    <svg class="h-8 w-8" width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">

      <g id="SVGRepo_bgCarrier" stroke-width="0"/>

      <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>

      <g id="SVGRepo_iconCarrier"> <path d="M9 16H9.01M12 11H12.01M7 10H7.01M15 16H15.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C12 5.76142 13.7909 8 16 8C16 10.2091 18.2386 12 21 12Z" stroke="#f5f5f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </g>

    </svg>
  </button>
</template>

<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'

type ConsentPrefs = { analytics: boolean; ads: boolean }
const STORAGE_KEY = 'cookieConsent.v1'

const mounted = ref(false)
const decision = ref<null | 'accepted' | 'rejected' | 'custom'>(null)
const prefs = reactive<ConsentPrefs>({ analytics: false, ads: false })

onMounted(() => {
  mounted.value = true
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as { decision: typeof decision.value; prefs: ConsentPrefs }
      if (saved?.prefs) Object.assign(prefs, saved.prefs)
      if (saved?.decision) {
        decision.value = saved.decision
        applyConsent(prefs)
      }
    }
  } catch {
    // ignore
  }
})

function saveState(kind: typeof decision.value) {
  decision.value = kind
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ decision: kind, prefs }))
}

function acceptAll() {
  prefs.analytics = true
  prefs.ads = true
  applyConsent(prefs)
  saveState('accepted')
  // pushChoiceEvent('accept_all')
}

function rejectAll() {
  prefs.analytics = false
  prefs.ads = false
  applyConsent(prefs)
  saveState('rejected')
  // pushChoiceEvent('reject_all')
}

function save() {
  applyConsent(prefs)
  saveState('custom')
  // pushChoiceEvent('custom')
}

function resetConsent() {
  decision.value = null
  localStorage.removeItem(STORAGE_KEY)
}

/** Comunica la scelta a Google Analytics, che si carica solo dopo il consenso alle statistiche */
const GA_ID = 'G-9TDCZ9V398'
let started = false

function applyConsent(p: ConsentPrefs) {
  const w = window as any
  const choice = {
    analytics_storage: p.analytics ? 'granted' : 'denied',
    ad_storage: p.ads ? 'granted' : 'denied',
    ad_user_data: p.ads ? 'granted' : 'denied',
    ad_personalization: p.ads ? 'granted' : 'denied'
  }

  if (started) {
    w.gtag('consent', 'update', choice)
    return
  }
  if (!p.analytics) return

  started = true
  w.dataLayer = w.dataLayer || []
  // gtag richiede proprio l'oggetto `arguments`
  w.gtag = function () { w.dataLayer.push(arguments) }
  w.gtag('consent', 'default', choice)
  w.gtag('js', new Date())
  w.gtag('config', GA_ID)

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}
</script>



