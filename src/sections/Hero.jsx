import { useRef } from 'react'
import { gsap, useAnim, useLarge } from '../anim.js'
import { photoAccueil, videos } from '../contenu/commun.js'
import { useLangue } from '../contenu/langue.jsx'
import { Extrait } from '../Lecteur.jsx'

const murs = ['matiere', 'geste', 'lumiere']

// Trois formats 9:16 côte à côte remplissent exactement un écran 16:9 :
// les petits cadres du départ s'assemblent en un mur de textures.
export default function Hero() {
  const ref = useRef(null)
  const { t } = useLangue()
  const large = useLarge()

  useAnim(ref, () => {
    const pans = gsap.utils.toArray('.pan')
    const L = () => innerWidth
    const H = () => ref.current.querySelector('.plateau').offsetHeight
    // centre et échelle de départ de chaque cadre, en part d'écran
    const depart = large
      ? [{ x: 0.51, y: 0.68, s: 0.42 }, { x: 0.69, y: 0.5, s: 0.7 }, { x: 0.893, y: 0.4, s: 0.46 }]
      : [{ x: 0.28, y: 0.73, s: 0.46 }, { x: 0.68, y: 0.81, s: 0.56 }, { x: 0.27, y: 0.905, s: 0.42 }]
    const ecart = (i, axe) => {
      const p = pans[i]
      return axe === 'x' ? depart[i].x * L() - (p.offsetLeft + p.offsetWidth / 2) : depart[i].y * H() - (p.offsetTop + p.offsetHeight / 2)
    }
    const place = (i) => ({ x: () => ecart(i, 'x'), y: () => ecart(i, 'y'), scale: depart[i].s })

    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    pans.forEach((p, i) => tl.fromTo(p, place(i), { x: 0, y: 0, scale: 1, ease: 'power2.inOut', duration: 1 }, [0.08, 0, 0.16][i]))
    gsap.set('.pan-mot', { autoAlpha: 0 })
    gsap.set('.pan-mot span', { yPercent: 110 })
    tl.to('.pan-mot', { autoAlpha: 1, stagger: 0.14, duration: 0.2 }, 1.02).to('.pan-mot span', { yPercent: 0, stagger: 0.14, duration: 0.45, ease: 'power3.out' }, 1.05)
    tl.to({}, { duration: 0.35 })

    // Entrée : le fond se déroule, la photo se déroule à son tour, les cadres se posent.
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo('.hero-fond', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }, 0)
      .fromTo('.hero-rouleau', { y: 0 }, { y: () => 1.01 * innerHeight, duration: 1.1, ease: 'power3.inOut' }, 0)
      .fromTo('.hero-photo', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' }, 0.3)
      .fromTo('.hero-photo img', { scale: 1.18 }, { scale: 1, duration: 1.7 }, 0.5)
      .fromTo('.pan-image', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, stagger: 0.12 }, 0.6)
      .fromTo('.hero-bas', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.95)
  }, [large])

  const vus = new Set()
  const raccourcis = videos.map((v, i) => [t.videos.liste[v.id].theme ?? t.videos.liste[v.id].titre, i]).filter(([n]) => !vus.has(n) && vus.add(n))
  return (
    <section className="hero" id="accueil" ref={ref}>
      <div className="plateau">
        <div className="hero-fond" /><div className="hero-rouleau rouleau" aria-hidden="true" />
        <div className="hero-texte">
          <div className="hero-photo"><img src={`./photos/${photoAccueil}.webp`} srcSet={`./mobile/${photoAccueil}.webp 800w, ./photos/${photoAccueil}.webp 1400w`} sizes="(max-width: 860px) 60vw, 36vw" alt={t.hero.photo} width="1400" height="1867" fetchPriority="high" /></div>
          <div className="hero-bas">
            <h1>{t.hero.titre}</h1>
            <p>{t.hero.texte}</p>
            <div className="actions"><a className="bouton plein" href="#videos">{t.hero.voir}</a><a className="bouton" href="#contact">{t.hero.ecrire}</a></div>
            <ul className="raccourcis" aria-label={t.hero.themes}>{raccourcis.map(([n, i]) => <li key={n}><a href={`#video-${i + 1}`}>{n}</a></li>)}</ul>
          </div>
        </div>
        <div className="mur" aria-hidden="true">
          {murs.map((m, i) => <div className={`pan pan-${m}`} key={m}><div className="pan-image"><Extrait id={m} /></div><p className="pan-mot"><span>{t.hero.mur[i]}</span></p></div>)}
        </div>
      </div>
    </section>
  )
}
