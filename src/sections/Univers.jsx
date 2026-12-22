import { Fragment, useRef } from 'react'
import { gsap, useAnim } from '../anim.js'
import { useLangue } from '../contenu/langue.jsx'
import { Extrait } from '../Lecteur.jsx'

export default function Univers() {
  const ref = useRef(null)
  const { t, langue } = useLangue()
  useAnim(ref, () => {
    const st = { trigger: ref.current.querySelector('p'), start: 'top 82%', end: 'bottom 45%', scrub: 0.4 }
    gsap.fromTo('.mot, .vignette', { opacity: (i, e) => (e.className === 'mot' ? 0.16 : 1) }, { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: st })
    gsap.utils.toArray('.vignette').forEach((v) => gsap.fromTo(v, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out', scrollTrigger: { trigger: v, start: 'top 80%', end: 'top 52%', scrub: 0.4 } }))
  }, [langue])
  return (
    <section className="univers" ref={ref}>
      <p key={langue}>{t.univers.split(' ').map((m, i) => {
        const v = m.match(/^\[\[(\w+)\]\]$/)
        return <Fragment key={i}>{v ? <span className="vignette"><Extrait id={v[1]} /></span> : <span className="mot">{m}</span>}{' '}</Fragment>
      })}</p>
    </section>
  )
}
