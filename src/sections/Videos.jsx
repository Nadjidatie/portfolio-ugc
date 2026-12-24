import { useEffect, useRef, useState } from 'react'
import { borne, gsap, ScrollTrigger, useAnim, useApproche, useCalme } from '../anim.js'
import { videos } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'
import { Lecteur } from '../Lecteur.jsx'
import { videoEcoutee } from '../musique.js'
import { Son } from '../Icones.jsx'

// Chaque vidéo est un décor complet. En défilant, le décor suivant se déroule
// par-dessus le précédent, comme un fond de papier que l'on descend.
export default function Videos() {
  const t = useTextes().videos
  const ref = useRef(null)
  const plateau = useRef(null)
  const statique = useCalme()
  const approche = useApproche(ref)
  const [scene, setScene] = useState(0)
  const [visible, setVisible] = useState(false)
  const [son, setSon] = useState(null)

  useAnim(ref, () => {
    const scenes = gsap.utils.toArray('.scene')
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: plateau.current, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true,
        onUpdate: (s) => setScene(borne(Math.floor(s.progress * (videos.length - 1 + 0.4) + 0.38), 0, videos.length - 1)),
      },
    })
    scenes.forEach((s, i) => {
      if (!i) return
      const a = i - 1 + 0.35
      tl.fromTo(s.querySelector('.scene-papier'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55 }, a)
        .fromTo(s.querySelector('.rouleau'), { y: () => -0.14 * innerHeight }, { y: () => 1.01 * innerHeight, duration: 0.55 }, a)
        .fromTo(s.querySelector('.scene-video'), { yPercent: -22, rotate: i % 2 ? -3 : 3 }, { yPercent: 0, rotate: 0, duration: 0.65, ease: 'power2.out' }, a)
        .fromTo(s.querySelector('.scene-titre'), { yPercent: -60 }, { yPercent: 0, duration: 0.65, ease: 'power2.out' }, a)
        .to(scenes[i - 1].querySelector('.scene-video'), { yPercent: 9, duration: 0.55 }, a)
    })
    tl.to({}, { duration: 0.01 }, videos.length - 1 + 0.39)
  }, [statique])

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (!e.isIntersecting) { setSon(null); videoEcoutee(false) } })
    o.observe(plateau.current)
    return () => o.disconnect()
  }, [])
  useEffect(() => { setSon((s) => (s === scene || statique ? s : null)) }, [scene, statique])
  // La musique de fond se tait dès qu'une vidéo est écoutée, et revient quand cette vidéo quitte l'écran.
  useEffect(() => { if (!statique) videoEcoutee(false) }, [scene, statique])
  useEffect(() => {
    if (son === null) return
    videoEcoutee(true)
    if (!statique) return
    // Page sans animation : les vidéos se suivent, on surveille celle qui est écoutée.
    const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { setSon(null); videoEcoutee(false) } })
    o.observe(ref.current.querySelectorAll('.scene-video')[son])
    return () => o.disconnect()
  }, [son, statique])
  useEffect(() => { ScrollTrigger.refresh() }, [statique])

  return (
    <section className="videos" id="videos" ref={ref}>
      <div className="videos-intro">
        <h2>{t.titre}</h2>
        <div><p>{t.texte}</p><p className="note">{t.note}</p></div>
      </div>
      <div className="videos-piste" ref={plateau} style={{ '--n': videos.length }}>
        {videos.map((v, i) => <span className="ancre" id={`video-${i + 1}`} key={v.id} style={{ '--i': i }} />)}
        <div className="videos-plateau">
          {videos.map((v, i) => {
            const x = t.liste[v.id]
            const nom = `${x.titre}, ${x.produit}`
            const actif = visible && (statique || scene === i)
            return (
              <article className="scene" key={v.id} inert={!statique && scene !== i} aria-label={nom}>
                <div className={`scene-papier fond-${v.fond}`}>
                  <div className="scene-texte">
                    <h3 className="scene-titre">{x.titre}</h3>
                    <p className="produit">{x.produit}</p>
                    <p>{x.texte}</p>
                    <button type="button" className="bouton" aria-pressed={son === i} onClick={() => setSon(son === i ? null : i)}><Son actif={son === i} />{son === i ? t.couper : t.son}</button>
                  </div>
                  <div className="scene-video"><Lecteur id={v.id} nom={nom} actif={actif} image={approche} proche={approche && (statique ? visible : Math.abs(scene - i) < 2)} son={son === i} onSon={(oui) => setSon(oui ? i : null)} /></div>
                </div>
                {i > 0 && <div className={`rouleau fond-${v.fond}`} aria-hidden="true" />}
              </article>
            )
          })}
          <ol className={`reperes sur-${videos[scene].fond}`} aria-label={t.choisir}>
            {videos.map((v, i) => <li key={v.id}><a href={`#video-${i + 1}`} aria-current={scene === i || undefined} aria-label={`${t.video} ${i + 1}, ${t.liste[v.id].titre}`}><img src={approche ? `./videos/${v.id}.webp` : undefined} alt="" width="36" height="64" loading="lazy" /></a></li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}
