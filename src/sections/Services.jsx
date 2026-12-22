import { useRef, useState } from 'react'
import { gsap, useAnim } from '../anim.js'
import { services } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'
import { Extrait } from '../Lecteur.jsx'

// Sept lés de papier suspendus, comme un nuancier de fonds : on en déroule un.
export default function Services() {
  const t = useTextes().services
  const ref = useRef(null)
  const [ouvert, setOuvert] = useState(0)
  const souris = (e, i) => e.pointerType === 'mouse' && setOuvert(i)
  useAnim(ref, () => {
    gsap.fromTo('.le', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', stagger: 0.09, duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: '.nuancier', start: 'top 72%' } })
  })
  return (
    <section className="services" id="services" ref={ref}>
      <div className="services-intro"><h2>{t.titre}</h2><p>{t.texte}</p></div>
      <div className="tringle" aria-hidden="true" />
      <ul className="nuancier">
        {services.map((s, i) => {
          const actif = ouvert === i
          return (
            <li className={`le fond-${s.fond}${actif ? ' ouvert' : ''}`} key={s.id} style={{ '--i': i }} onPointerEnter={(e) => souris(e, i)}>
              <h3><button type="button" aria-expanded={actif} aria-controls={`service-${s.id}`} onClick={() => setOuvert(i)}><span>{t.liste[s.id].court ? <><i className="long">{t.liste[s.id].titre}</i><i className="court">{t.liste[s.id].court}</i></> : t.liste[s.id].titre}</span></button></h3>
              <div className="le-dedans" id={`service-${s.id}`} inert={!actif}>
                <div className="le-image">{s.extrait ? <Extrait id={s.extrait} actif={actif} /> : <img src={`./photos/${s.photo}.webp`} alt="" loading="lazy" />}</div>
                <p>{t.liste[s.id].texte}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
