// Hors ligne : la page et ses fichiers sont gardés après la première visite.
// Réseau d'abord pour la page (une nouvelle version s'affiche dès qu'elle est
// en ligne), cache d'abord pour les fichiers construits (leur nom change à
// chaque version).
const CACHE = 'sillon-mobile-v2'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(cles => Promise.all(cles.filter(c => c !== CACHE).map(c => caches.delete(c))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  // Le rappel d'agenda va droit au serveur, et son texte n'est pas gardé en copie.
  if (new URL(req.url).pathname.endsWith('/rappel.ics')) return
  // Les résultats des agents changent chaque jour : réseau d'abord, copie si hors ligne.
  if (req.mode === 'navigate' || new URL(req.url).pathname.includes('/donnees/')) {
    e.respondWith(
      fetch(req)
        .then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put(req, copie)); return r })
        .catch(() => caches.match(req).then(r => r ?? caches.match('./'))),
    )
    return
  }
  e.respondWith(
    caches.match(req).then(r => r ?? fetch(req).then(rep => {
      if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then(c => c.put(req, copie)) }
      return rep
    })),
  )
})
