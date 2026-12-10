// Généré à la construction : copie hors ligne de Sillon (version web).
const CACHE = 'sillon-1cd6caa513a6'
const BASE = "/patrimoine-web/"
const FICHIERS = ["/patrimoine-web/","/patrimoine-web/assets/Affaires-DYXOwW9P.js","/patrimoine-web/assets/Affiner-CQSY4elR.js","/patrimoine-web/assets/AideFicheConseil-C0QrVWzy.js","/patrimoine-web/assets/ApercuMail-BmS_71cv.js","/patrimoine-web/assets/AssuranceVie-4h2B0DM5.js","/patrimoine-web/assets/BandeauExemple-Jdha83OE.js","/patrimoine-web/assets/BarresAnnees-B2x5L1s6.js","/patrimoine-web/assets/BarresDoubles-Des9F4Bo.js","/patrimoine-web/assets/BoutonAffaire-WYNQe5aZ.js","/patrimoine-web/assets/Budget-DP8_daDk.js","/patrimoine-web/assets/Calendrier-CYJs5tD-.js","/patrimoine-web/assets/Capacite-CA3q8ADW.js","/patrimoine-web/assets/Champs-DhPEd8Fb.js","/patrimoine-web/assets/ChoixScpi-2ityBpnV.js","/patrimoine-web/assets/Echanges-B-ilXqNG.js","/patrimoine-web/assets/EffetLevier-CwIK-V0m.js","/patrimoine-web/assets/EpargneSalariale-C7fFXcla.js","/patrimoine-web/assets/Exceltis-CmWmqQyh.js","/patrimoine-web/assets/FicheClient-B4ThFDeb.js","/patrimoine-web/assets/Immo-B6_nGggr.js","/patrimoine-web/assets/ImportClients-Bq75ZY0k.js","/patrimoine-web/assets/IndiceReprise-pX4o0ouY.js","/patrimoine-web/assets/ListeEcheances-C9gsBWj5.js","/patrimoine-web/assets/MesScpi-f8Tv4YTy.js","/patrimoine-web/assets/MonCabinet-DsRXOi8t.js","/patrimoine-web/assets/ObjectifRetraite-4xted6Id.js","/patrimoine-web/assets/OngletFonds-C2k8N6O0.js","/patrimoine-web/assets/Per-yPGEwJpO.js","/patrimoine-web/assets/PierreDeuxCoups-HlGKA5ET.js","/patrimoine-web/assets/Pilotage-uCXsTvBz.js","/patrimoine-web/assets/Preconisations-BTcV-r4n.js","/patrimoine-web/assets/Prospection-B7Q3tzaq.js","/patrimoine-web/assets/ReglageDroitsReduits-D9B9Vtcm.js","/patrimoine-web/assets/Repliable-Dy8flp4x.js","/patrimoine-web/assets/ResidencePrincipale-4EWJNHWG.js","/patrimoine-web/assets/Ressources-CFNAYTvb.js","/patrimoine-web/assets/ScpiViVp-qY9hkYpo.js","/patrimoine-web/assets/Synthese-DZU4jssU.js","/patrimoine-web/assets/Taches-BybZkuhW.js","/patrimoine-web/assets/__vite-browser-external-BOzCrsLk.js","/patrimoine-web/assets/acheterLouer-DShnhe7Q.js","/patrimoine-web/assets/affaires-CP5hGzSw.js","/patrimoine-web/assets/calendrier-CTgr4dyZ.js","/patrimoine-web/assets/commun-C9_8cPUC.js","/patrimoine-web/assets/communs-DazcY3ZW.js","/patrimoine-web/assets/diapositives-BvI83yid.js","/patrimoine-web/assets/dispositifs-DEs-g3UM.js","/patrimoine-web/assets/droitsEntree-BeojTiuH.js","/patrimoine-web/assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","/patrimoine-web/assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","/patrimoine-web/assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","/patrimoine-web/assets/gammeStellium-CTwANP9L.js","/patrimoine-web/assets/graphiques-ccChCUNi.js","/patrimoine-web/assets/importClients-fWUd_Yl8.js","/patrimoine-web/assets/importTaches-D4D0TrnZ.js","/patrimoine-web/assets/index-CpR0nYXN.css","/patrimoine-web/assets/index-hK_EVgEe.js","/patrimoine-web/assets/jszip.min-ByZ_lUPV.js","/patrimoine-web/assets/logoCouverture-CZgTuXpd.js","/patrimoine-web/assets/opportunites-B5rCfL0q.js","/patrimoine-web/assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","/patrimoine-web/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/patrimoine-web/assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","/patrimoine-web/assets/pptxgen.es-BNCKoTUz.js","/patrimoine-web/assets/preconisations-CEVdp179.js","/patrimoine-web/assets/preconisations-TKR2tHf0.js","/patrimoine-web/assets/presentation-CJNuq3az.js","/patrimoine-web/assets/presentationEpargneSalariale-L908ggla.js","/patrimoine-web/assets/projection-Chns1cDl.js","/patrimoine-web/assets/propositionEpargneSalariale-KCcZ4j57.js","/patrimoine-web/assets/reprise-8o1GJROO.js","/patrimoine-web/assets/tableur-Da0yguZ4.js","/patrimoine-web/assets/theme-CKxC3b5I.js","/patrimoine-web/assets/useLigneChoisie-BdSKgUgH.js","/patrimoine-web/assets/webview-yKANads_.js","/patrimoine-web/assets/window-DSa-Djjb.js","/patrimoine-web/assets/xlsx-DFCGu4-A.js","/patrimoine-web/budget-3-comptes.html","/patrimoine-web/budget-client.html","/patrimoine-web/favicon.svg","/patrimoine-web/icones/icone-256.png","/patrimoine-web/icones/icone-512.png","/patrimoine-web/icons.svg","/patrimoine-web/manifest.webmanifest","/patrimoine-web/robots.txt"]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms.filter(n => n.startsWith('sillon-') && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // La page : d'abord internet (pour avoir la dernière version), sinon la copie.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match(BASE, { ignoreSearch: true })))
    return
  }
  // Le reste porte une empreinte dans son nom : la copie suffit.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)))
})
