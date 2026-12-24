import { useRef, useState } from 'react'
import { borne, gsap, useAnim, useApproche, useCalme } from '../anim.js'
import { etapes } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'

// La collaboration se lit comme un montage : la pellicule avance sous la tête de lecture.
export default function Methode() {
  const t = useTextes().methode
  const ref = useRef(null)
  const film = useRef(null)
  const statique = useCalme()
  const approche = useApproche(ref)
  const [etape, setEtape] = useState(0)
  useAnim(ref, () => {
    gsap.fromTo(film.current, { x: 0 }, {
      x: () => -film.current.offsetWidth, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true, onUpdate: (s) => setEtape(borne(Math.floor(s.progress * etapes.length), 0, etapes.length - 1)) },
    })
  }, [statique])
  const aller = (i) => {
    const r = ref.current
    scrollTo({ top: r.getBoundingClientRect().top + scrollY + ((i + 0.4) / etapes.length) * (r.offsetHeight - innerHeight), behavior: 'smooth' })
  }
  return (
    <section className="methode" id="methode" ref={ref}>
      <div className="methode-plateau">
        <h2>{t.titre}</h2>
        <ol className="methode-textes">
          {t.etapes.map((e, i) => (
            <li key={i} className={i === etape ? 'la' : i < etape ? 'passee' : ''}><h3><span>{e.titre}</span></h3><p>{e.texte}</p></li>
          ))}
        </ol>
        <nav className="banc" aria-label={t.piste}>
          <ol className="film" ref={film}>
            {etapes.map((e, i) => (
              <li key={i}><button type="button" className={`fond-${e.fond}`} aria-current={i === etape ? 'step' : undefined} onClick={() => aller(i)} onFocus={(ev) => ev.target.matches(':focus-visible') && aller(i)}><span>{t.etapes[i].court}</span><i style={{ backgroundImage: approche ? `url(./extraits/${e.film}.webp)` : undefined }} /></button></li>
            ))}
          </ol>
          <div className="tete" aria-hidden="true" />
        </nav>
      </div>
    </section>
  )
}
