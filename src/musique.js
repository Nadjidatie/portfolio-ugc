import { useSyncExternalStore } from 'react'

// La musique de fond : public/musique.m4a, jouée très bas (origine et préparation dans le README).
// Le son passe par Web Audio : c'est le seul moyen de faire un fondu sur iPhone.
const NIVEAU = 0.1
const FONDU = 4 // secondes

let voulue = false // l'icône est allumée
let video = false // une vidéo est écoutée avec le son
let ctx, gain, son
let pause = 0
const abonnes = new Set()
const prevenir = () => abonnes.forEach((f) => f())

function charger() {
  const a = new Audio('./musique.m4a')
  a.loop = true
  return a
}
function preparer() {
  if (ctx) return
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  gain = ctx.createGain()
  gain.gain.value = 0
  son ??= charger()
  son.volume = 1
  ctx.createMediaElementSource(son).connect(gain).connect(ctx.destination)
}
function volume(cible, duree) {
  const g = gain.gain, t = ctx.currentTime
  g.cancelScheduledValues(t)
  g.setValueAtTime(g.value, t)
  g.linearRampToValueAtTime(cible, t + duree)
}

function appliquer() {
  clearTimeout(pause)
  if (voulue && !video && !document.hidden) {
    preparer()
    ctx.resume().catch(() => {}) // à faire pendant le clic, sinon le navigateur refuse
    // Le fondu ne commence que lorsque la musique joue vraiment.
    son.play().then(() => voulue && !video && !document.hidden && volume(NIVEAU, FONDU))
      .catch((e) => { if (e.name !== 'AbortError') voulue = false }).then(prevenir)
  } else if (ctx) {
    volume(0, 0.02) // arrêt immédiat : juste de quoi éviter un « clac »
    pause = setTimeout(() => son.pause(), 60)
  }
}

const garder = (v) => { try { localStorage.setItem('musique', v) } catch { /* stockage bloqué */ } }
let touchee = false // l'icône a déjà servi
export function basculerMusique() {
  touchee = true
  voulue = !voulue
  garder(voulue ? 'oui' : 'non')
  prevenir()
  appliquer()
}
// Appelé par les vidéos : vrai dès qu'on en écoute une, faux quand elle quitte l'écran.
export function videoEcoutee(oui) {
  if (video === oui) return
  video = oui
  appliquer()
}
export const useMusique = () => useSyncExternalStore((f) => { abonnes.add(f); return () => abonnes.delete(f) }, () => voulue)

// La musique part dès l'arrivée si le navigateur l'autorise. La plupart refusent le son avant
// un premier geste : elle part alors au premier clic, toucher ou touche du clavier.
// Une personne qui l'a coupée lors d'une visite précédente ne l'entend pas.
let coupee = false
try { coupee = localStorage.getItem('musique') === 'non' } catch { /* stockage bloqué */ }
if (!coupee) {
  const gestes = ['mousedown', 'touchend', 'click', 'keydown']
  const premier = (e) => {
    if (voulue || e.target.closest?.('.musique')) return gestes.forEach((g) => removeEventListener(g, premier, true))
    if (e.type === 'keydown' && ['Tab', 'Escape', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return
    voulue = true
    appliquer()
  }
  gestes.forEach((g) => addEventListener(g, premier, true))

  son = charger()
  son.volume = 0
  son.play().then(() => {
    if (ctx) return // un geste est arrivé entre-temps
    preparer()
    ctx.resume().catch(() => {})
    setTimeout(() => {
      if (voulue || touchee) return
      if (ctx.state !== 'running') return son.pause()
      son.currentTime = 0
      voulue = true
      appliquer()
    }, 250)
  }).catch(() => {})
}
document.addEventListener('visibilitychange', appliquer)
