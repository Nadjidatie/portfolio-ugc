import { useRef } from 'react'
import { gsap, useAnim } from '../anim.js'
import { outils, portrait } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'
import { Icone } from '../Icones.jsx'

export default function Apropos() {
  const t = useTextes().apropos
  const ref = useRef(null)
  useAnim(ref, () => {
    // Le portrait apparaît comme une lumière à travers un store.
    gsap.fromTo('.portrait', { '--lame': '0px' }, { '--lame': '91px', ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top 80%', end: 'top 22%', scrub: 0.5 } })
    gsap.fromTo('.portrait img', { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.fromTo('.outils li', { y: 46, rotate: (i) => (i % 2 ? 9 : -9), autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, stagger: 0.07, duration: 0.8, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.outils', start: 'top 85%' } })
  })
  return (
    <section className="apropos" id="apropos" ref={ref}>
      <div className="portrait"><img src={`./photos/${portrait}.webp`} alt={t.alt} width="1200" height="1600" loading="lazy" /></div>
      <div className="apropos-texte">
        <h2>{t.titre}</h2>
        {t.textes.map((x) => <p key={x}>{x}</p>)}
        <h3>{t.materiel}</h3>
        <ul className="outils">{outils.map((o) => <li key={o}><Icone nom={o} /><span>{t.outils[o]}</span></li>)}</ul>
      </div>
    </section>
  )
}
