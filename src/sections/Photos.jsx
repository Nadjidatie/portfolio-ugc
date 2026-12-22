import { useEffect, useRef, useState } from 'react'
import { gsap, useAnim, useCalme, useLarge } from '../anim.js'
import { enGrand, photos } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'
import { Croix, Vers } from '../Icones.jsx'

const vraies = photos.filter((p) => p.id)

function Visionneuse({ index, setIndex }) {
  const t = useTextes().photos
  const ref = useRef(null)
  const depart = useRef(null)
  const ouverte = index !== null
  useEffect(() => {
    if (ouverte && !ref.current.open) ref.current.showModal()
    if (!ouverte && ref.current.open) ref.current.close()
  }, [ouverte])
  const aller = (n) => setIndex((index + n + vraies.length) % vraies.length)
  const p = ouverte ? vraies[index] : null
  const x = p && t.liste[p.id]
  return (
    <dialog
      className="visionneuse" ref={ref} aria-label={t.galerie} onClose={() => setIndex(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') aller(1); if (e.key === 'ArrowLeft') aller(-1) }}
      onClick={(e) => e.target === ref.current && setIndex(null)}
      onPointerDown={(e) => { depart.current = e.clientX }}
      onPointerUp={(e) => { const d = e.clientX - depart.current; if (e.pointerType !== 'mouse' && Math.abs(d) > 50) aller(d < 0 ? 1 : -1) }}
    >
      {p && (
        <figure key={p.id}>
          <img src={`./photos/${enGrand.includes(p.id) ? 'grand/' : ''}${p.id}.webp`} alt={x.alt} draggable="false" style={{ backgroundImage: `url(./photos/${p.id}.webp)` }} />
          <figcaption aria-live="polite"><strong>{x.titre}</strong>{x.details && <span>{x.details}</span>}</figcaption>
        </figure>
      )}
      <button type="button" className="vis-fermer" onClick={() => setIndex(null)} aria-label={t.fermer}><Croix /></button>
      <button type="button" className="vis-avant" onClick={() => aller(-1)} aria-label={t.precedente}><Vers /></button>
      <button type="button" className="vis-apres" onClick={() => aller(1)} aria-label={t.suivante}><Vers /></button>
    </dialog>
  )
}

// Ordinateur : la galerie avance de côté quand on défile. Téléphone : on la fait glisser au doigt.
export default function Photos() {
  const t = useTextes().photos
  const ref = useRef(null)
  const piste = useRef(null)
  const rail = useRef(null)
  const large = useLarge()
  const statique = useCalme()
  const epingle = large && !statique
  const [index, setIndex] = useState(null)

  useAnim(ref, () => {
    if (!large) return
    const course = () => rail.current.scrollWidth - innerWidth
    const taille = () => { piste.current.style.height = `${course() + innerHeight}px` }
    taille()
    const st = { trigger: piste.current, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefreshInit: taille }
    const avance = gsap.fromTo(rail.current, { x: 0 }, { x: () => -course(), ease: 'none', scrollTrigger: st })
    gsap.utils.toArray('.cliche').forEach((c) => {
      const cote = { trigger: c, containerAnimation: avance, start: 'left right', end: 'right left', scrub: true }
      gsap.fromTo(c.querySelector('img'), { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: cote })
      gsap.fromTo(c.querySelector('button'), { clipPath: 'inset(12% 0% 12% 55%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out', scrollTrigger: { ...cote, start: 'left 102%', end: 'left 62%' } })
    })
    gsap.utils.toArray('.chapitre span').forEach((c) => gsap.fromTo(c, { xPercent: 18 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: avance, start: 'left right', end: 'right left', scrub: true } }))
    return () => { if (piste.current) piste.current.style.height = '' }
  }, [large, statique])

  // Au clavier, la page défile jusqu'à la photo qui reçoit le focus.
  const suivre = (e) => {
    if (!epingle || !e.target.matches(':focus-visible')) return
    const c = e.target.closest('.cliche')
    const haut = piste.current.getBoundingClientRect().top + scrollY
    scrollTo({ top: haut + Math.max(0, c.offsetLeft - (innerWidth - c.offsetWidth) / 2), behavior: 'instant' })
  }

  let n = -1
  return (
    <section className="photos" id="photos" ref={ref}>
      <div className="photos-piste" ref={piste}>
        <div className="photos-cadre">
          <ul className="photos-rail" ref={rail} onFocus={suivre} tabIndex={epingle ? undefined : 0} aria-label={t.galerie}>
            <li className="photos-titre"><h2>{t.titre}</h2><p className="geste" aria-hidden="true">{t.geste}<Vers /></p></li>
            {photos.map((p) => {
              if (p.chapitre) return <li className="chapitre" key={p.chapitre}><span>{t.chapitres[p.chapitre]}</span></li>
              const i = ++n
              const x = t.liste[p.id]
              return (
                <li className={`cliche ${p.taille} ${p.place}`} key={p.id}>
                  <figure>
                    <button type="button" onClick={() => setIndex(i)} aria-label={`${t.ouvrir}, ${x.titre}`}><img src={`./photos/${p.id}.webp`} alt={x.alt} width="900" height="1200" loading="lazy" /></button>
                    <figcaption><strong>{x.titre}</strong>{x.details && <span>{x.details}</span>}</figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <Visionneuse index={index} setIndex={setIndex} />
    </section>
  )
}
