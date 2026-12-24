import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
export { gsap, ScrollTrigger }

const requete = (q) => {
  const m = matchMedia(q)
  const abonner = (f) => { m.addEventListener('change', f); return () => m.removeEventListener('change', f) }
  return () => useSyncExternalStore(abonner, () => m.matches)
}
export const useCalme = requete('(prefers-reduced-motion: reduce)')
export const useLarge = requete('(min-width: 861px)')
export const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Lance des animations GSAP limitées à une section, et les nettoie toutes seules.
// Rien ne s'anime si la personne a demandé moins de mouvement.
export function useAnim(ref, creer, deps = []) {
  useLayoutEffect(() => {
    if (calme()) return
    const ctx = gsap.context(creer, ref)
    return () => ctx.revert()
  }, deps) // eslint-disable-line
}

// Vrai dès qu'on approche d'un bloc : on ne télécharge ses images et ses vidéos qu'à ce moment-là.
export function useApproche(ref, ecrans = 1.5) {
  const [proche, setProche] = useState(false)
  useEffect(() => {
    if (proche) return
    const o = new IntersectionObserver(([e]) => e.isIntersecting && setProche(true), { rootMargin: `${ecrans * 100}% 0px` })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [proche])
  return proche
}
// Les téléphones reçoivent des vidéos plus légères (public/mobile).
const telephone = matchMedia('(max-width: 860px)').matches
export const film = (dossier, id) => `./${telephone ? 'mobile' : dossier}/${id}.mp4`

export const borne = (n, a, b) => Math.min(b, Math.max(a, n))
