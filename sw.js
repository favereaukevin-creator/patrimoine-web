// Généré à la construction : copie hors ligne de Sillon (version web).
const CACHE = 'sillon-13af031d82cc'
const BASE = "/patrimoine-web/"
const FICHIERS = ["/patrimoine-web/","/patrimoine-web/assets/Affaires-D6zdv-Nd.js","/patrimoine-web/assets/Affiner-B28HVGon.js","/patrimoine-web/assets/AideFicheConseil-Ck9Mh9UI.js","/patrimoine-web/assets/ApercuMail-BuIbJ90L.js","/patrimoine-web/assets/AssuranceVie-DfGHLx3v.js","/patrimoine-web/assets/BandeauExemple-Bl7HjQUD.js","/patrimoine-web/assets/BarresAnnees-DWyDFKFX.js","/patrimoine-web/assets/BarresDoubles-xSwOo7vm.js","/patrimoine-web/assets/BoutonAffaire-BudUDKwW.js","/patrimoine-web/assets/Budget-DN-FVpv4.js","/patrimoine-web/assets/Calendrier-CusVn29V.js","/patrimoine-web/assets/Capacite-B3q2KNKe.js","/patrimoine-web/assets/Champs-CdCEOwEN.js","/patrimoine-web/assets/ChoixScpi-D6iLwlT9.js","/patrimoine-web/assets/Echanges-CbGWLWO6.js","/patrimoine-web/assets/EffetLevier-CDnwqFr_.js","/patrimoine-web/assets/EpargneSalariale-Cu0CLZfP.js","/patrimoine-web/assets/Exceltis-BTbZlB8G.js","/patrimoine-web/assets/FicheClient-DJllUHTj.js","/patrimoine-web/assets/Immo-DwPg-dlX.js","/patrimoine-web/assets/ImportClients-Bzja-ydS.js","/patrimoine-web/assets/IndiceReprise-Bq4wg4_d.js","/patrimoine-web/assets/ListeEcheances-BJD-ktln.js","/patrimoine-web/assets/MesScpi-C5nbohQk.js","/patrimoine-web/assets/MonCabinet-DmcRZ54w.js","/patrimoine-web/assets/ObjectifRetraite-aKRtIhoM.js","/patrimoine-web/assets/OngletFonds-B09G8iCF.js","/patrimoine-web/assets/Per-D4lHk2CF.js","/patrimoine-web/assets/PierreDeuxCoups-Cjo1al55.js","/patrimoine-web/assets/Pilotage-BFgW2DeB.js","/patrimoine-web/assets/Preconisations-CV7T3jE0.js","/patrimoine-web/assets/Prospection-CUnrT4zF.js","/patrimoine-web/assets/ReglageDroitsReduits-HTKx3YNv.js","/patrimoine-web/assets/Repliable-H-miSk1s.js","/patrimoine-web/assets/ResidencePrincipale-BfdPxhm7.js","/patrimoine-web/assets/Ressources-DWKVxuJg.js","/patrimoine-web/assets/ScpiViVp-BH84l2ys.js","/patrimoine-web/assets/Synthese-JRtQlOop.js","/patrimoine-web/assets/Taches-CtDWjdnV.js","/patrimoine-web/assets/__vite-browser-external-Bg4KZVBU.js","/patrimoine-web/assets/acheterLouer-Ui0AUD6h.js","/patrimoine-web/assets/affaires-C8dUrU_Q.js","/patrimoine-web/assets/calendrier-BnmaPfaP.js","/patrimoine-web/assets/commun-ByEQUi4a.js","/patrimoine-web/assets/communs-DHKW-eyB.js","/patrimoine-web/assets/diapositives-RWckWuCz.js","/patrimoine-web/assets/dispositifs-xhk4DfSZ.js","/patrimoine-web/assets/droitsEntree-CG1pSyKW.js","/patrimoine-web/assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","/patrimoine-web/assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","/patrimoine-web/assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","/patrimoine-web/assets/gammeStellium-CTwANP9L.js","/patrimoine-web/assets/graphiques-ccChCUNi.js","/patrimoine-web/assets/importClients-CucJihLk.js","/patrimoine-web/assets/importTaches-Bx5UyPwF.js","/patrimoine-web/assets/index-CpR0nYXN.css","/patrimoine-web/assets/index-DlzpA6I1.js","/patrimoine-web/assets/jszip.min-BbiI1YYT.js","/patrimoine-web/assets/logoCouverture-DXpoubZ_.js","/patrimoine-web/assets/opportunites-C6b94Ybo.js","/patrimoine-web/assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","/patrimoine-web/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/patrimoine-web/assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","/patrimoine-web/assets/pptxgen.es-CLvdJ9UI.js","/patrimoine-web/assets/preconisations-Cc1kVbsZ.js","/patrimoine-web/assets/preconisations-ChSUbAk1.js","/patrimoine-web/assets/presentation-CymRg6aE.js","/patrimoine-web/assets/presentationEpargneSalariale-DKYHDM2-.js","/patrimoine-web/assets/projection-ChJF9pK-.js","/patrimoine-web/assets/propositionEpargneSalariale-B3xnkW3a.js","/patrimoine-web/assets/reprise-HWoT0x6_.js","/patrimoine-web/assets/tableur-Da0yguZ4.js","/patrimoine-web/assets/theme-CsUO8hS-.js","/patrimoine-web/assets/useLigneChoisie-D-W53b_7.js","/patrimoine-web/assets/webview-BB0PXHGl.js","/patrimoine-web/assets/window-CnjwlZD_.js","/patrimoine-web/assets/xlsx-Dl9id7JY.js","/patrimoine-web/budget-3-comptes.html","/patrimoine-web/budget-client.html","/patrimoine-web/favicon.svg","/patrimoine-web/icones/icone-256.png","/patrimoine-web/icones/icone-512.png","/patrimoine-web/icons.svg","/patrimoine-web/manifest.webmanifest","/patrimoine-web/robots.txt"]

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
