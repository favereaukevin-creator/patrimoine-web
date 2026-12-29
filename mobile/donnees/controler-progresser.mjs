// Contrôle de donnees/progresser.json avant toute publication par l'agent.
//   node controler-progresser.mjs nouveau.json [ancien.json]
// Une seule erreur et rien n'est publié : l'ancien fichier reste en ligne.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

/** Sources relues et retenues : administrations, autorités et organismes publics. */
export const SITES = [
  'service-public.gouv.fr', 'impots.gouv.fr', 'economie.gouv.fr', 'legifrance.gouv.fr',
  'amf-france.org', 'banque-france.fr', 'garantiedesdepots.fr', 'abe-infoservice.fr',
  'mesquestionsdargent.fr', 'ecb.europa.eu', 'insee.fr', 'urssaf.fr', 'info-retraite.fr',
  'notaires.fr', 'bpifrance-creation.fr',
]
export const THEMES = ['entreprise', 'scpi', 'assurance-vie', 'credit', 'retraite', 'transmission']
/** Promesses et injonctions qu'un conseiller ne doit pas répéter. */
const INTERDITS = [/sans (aucun )?risque/i, /rendement garanti/i, /capital garanti/i, /gains? assurés?/i, /à coup sûr/i, /il faut (acheter|investir|souscrire)/i]

export function siteAutorise(lien) {
  try {
    const u = new URL(lien)
    return u.protocol === 'https:' && !u.username && SITES.some(s => u.hostname === s || u.hostname.endsWith(`.${s}`))
  } catch { return false }
}

const jourValide = j => typeof j === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(j) && !Number.isNaN(Date.parse(j)) && new Date(j).toISOString().startsWith(j)

export function controler(d, ancien) {
  const e = []
  if (!jourValide(d?.date)) e.push('date absente ou invalide')
  if (typeof d?.prepareLe !== 'string' || Number.isNaN(Date.parse(d.prepareLe))) e.push('prepareLe absent ou invalide')
  if (!Array.isArray(d?.fiches) || d.fiches.length === 0) return [...e, 'aucune fiche']
  const ids = new Set()
  for (const f of d.fiches) {
    const n = `fiche ${f?.id ?? '?'}`
    const dire = m => e.push(`${n} : ${m}`)
    const court = (t, max, nom) => { if (typeof t !== 'string' || !t.trim()) dire(`${nom} manque`); else if (t.length > max) dire(`${nom} trop long (${t.length} > ${max})`) }
    if (!/^[a-z0-9-]{4,60}$/.test(f?.id ?? '')) dire('identifiant invalide')
    if (ids.has(f?.id)) dire('identifiant en double')
    ids.add(f?.id)
    if (!THEMES.includes(f?.theme)) dire('thème inconnu')
    if (!jourValide(f?.date) || !jourValide(f?.reluLe)) dire('date ou reluLe invalide')
    else if (f.reluLe < f.date || f.reluLe > d.date) dire('reluLe incohérent')
    court(f?.titre, 80, 'titre'); court(f?.essentiel, 420, 'essentiel'); court(f?.aDire, 260, 'aDire'); court(f?.attention, 420, 'attention')
    if (!Array.isArray(f?.points) || f.points.length < 2 || f.points.length > 5) dire('il faut 2 à 5 points')
    else for (const p of f.points) {
      court(p?.texte, 380, 'point'); court(p?.source, 70, 'source')
      if (!siteAutorise(p?.lien)) dire(`source hors liste : ${p?.lien}`)
    }
    if (f?.exemple !== undefined) {
      court(f.exemple?.titre, 140, "titre de l'exemple"); court(f.exemple?.note, 260, "note de l'exemple")
      const l = f.exemple?.lignes
      if (!Array.isArray(l) || l.length < 2 || l.length > 6) dire("l'exemple doit avoir 2 à 6 lignes")
      else l.forEach(x => { court(x?.label, 60, 'libellé'); court(x?.valeur, 24, 'valeur') })
    }
    if (f?.maj !== undefined) {
      court(f.maj?.texte, 260, 'mise à jour')
      if (!jourValide(f.maj?.date) || f.maj.date < f.date || f.maj.date > f.reluLe) dire('date de mise à jour incohérente')
    }
    if (!Array.isArray(f?.questions) || f.questions.length !== 3) dire('il faut exactement 3 questions')
    else for (const q of f.questions) {
      court(q?.q, 220, 'question'); court(q?.pourquoi, 320, 'explication')
      const c = q?.choix
      if (!Array.isArray(c) || c.length < 3 || c.length > 4 || new Set(c).size !== c.length) dire('une question doit avoir 3 ou 4 choix différents')
      else c.forEach(x => court(x, 110, 'choix'))
    }
    const mots = [f?.essentiel, ...(Array.isArray(f?.points) ? f.points.map(p => p?.texte) : []), f?.exemple?.note, f?.aDire, f?.attention].join(' ').split(/\s+/).length
    if (mots > 420) dire(`trop longue (${mots} mots) : la lecture doit tenir en 2 minutes`)
    // Les mauvaises réponses peuvent contenir une promesse : elles sont là pour être écartées.
    const lu = JSON.stringify({ ...f, attention: '', questions: Array.isArray(f?.questions) ? f.questions.map(q => [q?.q, q?.pourquoi]) : [] })
    for (const r of INTERDITS) if (r.test(lu)) dire(`formule interdite : ${lu.match(r)[0]}`)
    if (/<[a-z/!]/i.test(JSON.stringify(f))) dire('balise HTML')
  }
  for (const f of ancien?.fiches ?? []) if (!ids.has(f.id)) e.push(`fiche ${f.id} disparue : on ne supprime pas une fiche`)
  if (ancien && d.fiches.length > ancien.fiches.length + 1) e.push("plus d'une fiche nouvelle")
  return e
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const lire = p => JSON.parse(readFileSync(p, 'utf8'))
  const erreurs = controler(lire(process.argv[2]), process.argv[3] ? lire(process.argv[3]) : undefined)
  if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1) }
  console.log('Contrôle réussi')
}
