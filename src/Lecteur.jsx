import { useEffect, useRef, useState } from 'react'
import { calme, film, useApproche } from './anim.js'
import { Lecture, Revoir, Son } from './Icones.jsx'
import { useTextes } from './contenu/langue.jsx'

const minutes = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// Sur iPhone, seul le volume du téléphone agit : le curseur y est masqué.
const volumeReglable = (() => {
  const v = document.createElement('video')
  v.volume = 0.5
  return v.volume === 0.5
})()

// La vidéo tourne sans le son quand « actif » est vrai. La barre reste cachée :
// elle apparaît au passage de la souris, au toucher ou au clavier.
export function Lecteur({ id, nom, actif, proche, image, son, onSon }) {
  const t = useTextes().videos.lecteur
  const video = useRef(null)
  const choix = useRef(false) // pause demandée par la personne
  const doigt = useRef(false)
  const minuteur = useRef(0)
  const [enCours, setEnCours] = useState(false)
  const [touche, setTouche] = useState(false)
  const [bloque, setBloque] = useState(calme) // lecture automatique impossible
  const [temps, setTemps] = useState(0)
  const [duree, setDuree] = useState(0)
  const [volume, setVolume] = useState(0.8)

  useEffect(() => {
    const v = video.current
    v.muted = !son
    v.volume = volume
  }, [son, volume])

  useEffect(() => {
    const v = video.current
    if (!actif) v.pause()
    else if (!choix.current && !calme()) v.play().catch((e) => e.name === 'NotAllowedError' && setBloque(true))
  }, [actif])

  // « Regarder avec le son » : la vidéo repart du début.
  const avant = useRef(false)
  useEffect(() => {
    if (son && !avant.current) { choix.current = false; video.current.play().catch(() => {}) }
    avant.current = son
  }, [son])

  useEffect(() => () => clearTimeout(minuteur.current), [])

  const lire = () => { choix.current = false; video.current.play().catch(() => {}) }
  const basculer = () => {
    if (video.current.paused) lire()
    else { choix.current = true; video.current.pause() }
  }
  const aller = (s) => { video.current.currentTime = s; setTemps(s) }
  const montrer = () => {
    clearTimeout(minuteur.current)
    setTouche(true)
    minuteur.current = setTimeout(() => setTouche(false), 3000)
  }
  const surVideo = () => {
    if (!doigt.current) basculer()
    else if (touche) { clearTimeout(minuteur.current); setTouche(false) }
    else montrer()
  }

  return (
    <div className={`lecteur${touche || bloque ? ' barre' : ''}`} style={{ backgroundImage: image ? `url(./videos/${id}.webp)` : undefined }} onPointerDown={(e) => { doigt.current = e.pointerType !== 'mouse' }}>
      <video
        ref={video} src={proche ? film('videos', id) : undefined}
        muted loop playsInline preload={actif ? 'auto' : proche ? 'metadata' : 'none'} aria-label={nom} width="720" height="1280"
        onPlay={() => { setEnCours(true); if (!calme()) setBloque(false) }} onPause={() => setEnCours(false)}
        onLoadedMetadata={(e) => setDuree(e.target.duration)} onTimeUpdate={(e) => setTemps(e.target.currentTime)}
        onClick={surVideo}
      />
      <div className="commandes" onClick={() => doigt.current && montrer()} onInput={() => doigt.current && montrer()}>
        <input
          className="avance" type="range" min="0" max={duree || 1} step="0.1" value={Math.min(temps, duree || 1)}
          style={{ '--part': `${duree ? (temps / duree) * 100 : 0}%` }} disabled={!duree}
          onChange={(e) => aller(+e.target.value)} aria-label={`${t.avancer}, ${nom}`} aria-valuetext={minutes(temps)}
        />
        <div className="boutons">
          <button type="button" onClick={basculer} aria-label={`${enCours ? t.pause : t.lire}, ${nom}`}><Lecture enCours={enCours} /></button>
          <button type="button" onClick={() => { aller(0); lire() }} aria-label={`${t.revoir}, ${nom}`}><Revoir /></button>
          <span className="temps">{minutes(temps)}</span>
          <button type="button" className="son" onClick={() => onSon(!son)} aria-label={`${son ? t.couper : t.son}, ${nom}`}><Son actif={son} /></button>
          {volumeReglable && (
            <input
              className="volume" type="range" min="0" max="1" step="0.05" value={son ? volume : 0}
              style={{ '--part': `${son ? volume * 100 : 0}%` }}
              onChange={(e) => { setVolume(+e.target.value); onSon(+e.target.value > 0) }} aria-label={`${t.volume}, ${nom}`}
            />
          )}
        </div>
      </div>
    </div>
  )
}

// Petit film décoratif, muet : il ne tourne que s'il est visible.
// Son image d'attente est en fond : Safari efface trop tôt l'attribut poster et laisse un trou.
export function Extrait({ id, actif = true, ...reste }) {
  const video = useRef(null)
  const proche = useApproche(video)
  useEffect(() => {
    const v = video.current
    if (!actif || calme()) { v.pause(); return }
    const o = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: '15%' })
    o.observe(v)
    return () => o.disconnect()
  }, [actif])
  return <video ref={video} src={film('extraits', id)} style={{ backgroundImage: proche ? `url(./extraits/${id}.webp)` : undefined }} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} {...reste} />
}
