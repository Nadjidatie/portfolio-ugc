import { useEffect, useRef, useState } from 'react'
import { accueil, quiSuisJe, videos, photos, contact } from './contenu.js'
import { Fleche, Fleur, Icone, Insta, Lecture, Mail, Revoir, Son } from './Icones.jsx'

const numero = (i) => String(i + 1).padStart(2, '0')
// le « · » reste collé au mot qui le précède
const joli = (t) => t.replaceAll(' · ', '\u00a0· ')
// un thème de l'accueil mène à la première vidéo qui porte la même légende
const videoDuTheme = (t) => videos.liste.findIndex((v) => v.legende.toLowerCase() === t.toLowerCase())
const photo = (f) => `./photos/${f}`
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Transition entre les pages : la page qui part se retire doucement,
// celle qui arrive monte et apparaît.
function useTransitions() {
  useEffect(() => {
    if (calme()) return
    const pages = [...document.querySelectorAll('.page')]
    const vus = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('vu'), vus.unobserve(e.target))),
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.documentElement.classList.add('anime')
    document.querySelectorAll('.monte').forEach((e) => vus.observe(e))
    let attente = 0
    const maj = () => {
      attente = 0
      const h = innerHeight
      pages.forEach((p, i) => {
        const bas = p.getBoundingClientRect().bottom
        const sortie = i === pages.length - 1 ? 0 : Math.min(1, Math.max(0, 1 - bas / (h * 0.6)))
        p.style.setProperty('--sortie', sortie.toFixed(3))
      })
    }
    const demande = () => { attente ||= requestAnimationFrame(maj) }
    addEventListener('scroll', demande, { passive: true })
    addEventListener('resize', demande)
    maj()
    return () => {
      removeEventListener('scroll', demande)
      removeEventListener('resize', demande)
      cancelAnimationFrame(attente)
      vus.disconnect()
    }
  }, [])
}

const minutes = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// Sur iPhone, seul le volume du téléphone agit : le curseur y est masqué.
const volumeReglable = (() => {
  const v = document.createElement('video')
  v.volume = 0.5
  return v.volume === 0.5
})()

function Telephone({ fichier, nom, sonActif, onSon }) {
  const video = useRef(null)
  const choix = useRef(false) // pause demandée par la personne
  const doigt = useRef(false)
  const minuteur = useRef(0)
  const [enCours, setEnCours] = useState(false)
  const [touche, setTouche] = useState(false) // barre affichée au doigt
  const [bloque, setBloque] = useState(calme) // lecture automatique impossible
  const [temps, setTemps] = useState(0)
  const [duree, setDuree] = useState(0)
  const [volume, setVolume] = useState(0.8)

  // Lecture automatique sans le son : elle démarre un écran avant l'arrivée
  // sur la vidéo, pour ne pas tout télécharger d'un coup sur mobile.
  useEffect(() => {
    const v = video.current
    const lancer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!choix.current && !calme()) v.play().catch((err) => err.name === 'NotAllowedError' && setBloque(true))
    }, { rootMargin: '100% 100%' })
    lancer.observe(v)
    return () => lancer.disconnect()
  }, [])

  useEffect(() => {
    video.current.muted = !sonActif
    video.current.volume = volume
  }, [sonActif, volume])

  const lire = () => { choix.current = false; video.current.play().catch(() => {}) }
  const basculer = () => {
    if (video.current.paused) lire()
    else { choix.current = true; video.current.pause() }
  }
  const aller = (t) => { video.current.currentTime = t; setTemps(t) }
  const son = () => {
    if (!sonActif) { if (!volume) setVolume(0.8); video.current.muted = false; lire() }
    onSon(!sonActif)
  }
  // Au doigt : un toucher montre la barre, qui se cache seule après 3 secondes.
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
  const regler = (n) => { setVolume(n); onSon(n > 0) }

  return (
    <div
      className={`telephone${touche || bloque ? ' barre' : ''}`}
      onPointerDown={(e) => { doigt.current = e.pointerType !== 'mouse' }}
    >
      <video
        ref={video} src={`./videos/${fichier}.mp4`} poster={`./videos/${fichier}.webp`}
        muted loop playsInline preload="none" aria-label={`Vidéo ${nom}`}
        onPlay={() => { setEnCours(true); if (!calme()) setBloque(false) }} onPause={() => setEnCours(false)}
        onLoadedMetadata={(e) => setDuree(e.target.duration)} onTimeUpdate={(e) => setTemps(e.target.currentTime)}
        onClick={surVideo}
      />
      <div className="commandes" onClick={() => doigt.current && montrer()} onInput={() => doigt.current && montrer()}>
          <input
            className="avance" type="range" min="0" max={duree || 1} step="0.1" value={Math.min(temps, duree || 1)}
            style={{ '--part': `${duree ? (temps / duree) * 100 : 0}%` }} disabled={!duree}
            onChange={(e) => aller(+e.target.value)} aria-label={`Avancer ou reculer dans la vidéo ${nom}`} aria-valuetext={minutes(temps)}
          />
          <div className="boutons">
            <button type="button" onClick={basculer} aria-label={`${enCours ? 'Mettre en pause' : 'Lire'} la vidéo ${nom}`}><Lecture enCours={enCours} /></button>
            <button type="button" onClick={() => { aller(0); lire() }} aria-label={`Revoir la vidéo ${nom} depuis le début`}><Revoir /></button>
            <span className="temps">{minutes(temps)}</span>
            <button type="button" className="son" onClick={son} aria-label={`${sonActif ? 'Couper' : 'Activer'} le son de la vidéo ${nom}`}><Son actif={sonActif} /></button>
            {volumeReglable && (
              <input
                className="volume" type="range" min="0" max="1" step="0.05" value={sonActif ? volume : 0}
                style={{ '--part': `${sonActif ? volume * 100 : 0}%` }}
                onChange={(e) => regler(+e.target.value)} aria-label={`Volume de la vidéo ${nom}`}
              />
            )}
          </div>
      </div>
    </div>
  )
}

function Accueil() {
  return (
    <section className="page accueil" id="accueil">
      <div className="contenu">
        <div className="titre-accueil">
          <h1>{accueil.nom}</h1>
          <p className="metier">{accueil.metier}</p>
        </div>
        <a className="bouton" href="#contact">{accueil.bouton}</a>
        <Fleche />
        {contact.instagram && <a className="insta" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Mon Instagram"><Insta /></a>}
        <ul className="themes">{accueil.themes.map((t) => {
          const i = videoDuTheme(t)
          return <li key={t}>{i < 0 ? `${t}.` : <a href={`#video-${i + 1}`}>{t}.</a>}</li>
        })}</ul>
      </div>
      <div className="telephone telephone-accueil"><img src={photo(accueil.apercu)} alt="Aperçu de mon compte Instagram nyx.l23" /></div>
      <div className="cadre cadre-accueil"><img src={photo(accueil.photo)} alt="Nadjidatie en chemise rayée bleue, téléphone à la main" fetchPriority="high" /></div>
    </section>
  )
}

function QuiSuisJe() {
  return (
    <section className="page qui" id="qui-suis-je">
      <div className="contenu">
        <div className="presentation">
          <h2 className="monte">{quiSuisJe.titre}</h2>
          <p className="infos monte">{quiSuisJe.infos.map((x) => <span key={x}>{x}</span>)}</p>
          {quiSuisJe.textes.map((x) => <p className="monte" key={x}>{x}</p>)}
          <div className="ornement monte" aria-hidden="true"><i /><Fleur /><Fleur coeur="#feaaa0" /><Fleur /><i /></div>
          <ul className="outils monte">
            {quiSuisJe.outils.map((o) => <li key={o.nom}><Icone nom={o.icone} /><span>{o.nom}</span></li>)}
          </ul>
        </div>
      </div>
      <div className="cadre cadre-qui"><img src={photo(quiSuisJe.photo)} alt={quiSuisJe.description} loading="lazy" /></div>
    </section>
  )
}

function Videos() {
  const [son, setSon] = useState(null)
  return (
    <section className="page videos" id="videos">
      <div className="contenu">
        <h2 className="monte">{videos.titre}</h2>
        <ul className="rangee">
          {videos.liste.map((v, i) => (
            <li className="monte" id={`video-${i + 1}`} key={v.fichier}>
              <h3>{numero(i)} · {v.legende}</h3>
              <Telephone fichier={v.fichier} nom={`${numero(i)} ${v.legende}`} sonActif={son === i} onSon={(oui) => setSon((avant) => (oui ? i : avant === i ? null : avant))} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Photos() {
  return (
    <section className="page photos" id="photos">
      <div className="contenu">
        <h2 className="monte">{photos.titre}</h2>
        <ul className="grille">
          {photos.liste.map((p, i) => (
            <li className="monte" key={p.fichier}>
              <figure>
                <img src={photo(p.fichier)} alt={[p.legende, ...p.details].join(', ')} width="900" height="1200" loading="lazy" />
                <figcaption>{joli(`${numero(i)} · ${p.legende}`)}{p.details.map((d) => <span key={d}>{d}</span>)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="page contact" id="contact">
      <div className="contenu deux">
        <img className="portrait monte" src={photo(contact.photo)} alt={contact.description} width="900" height="1200" loading="lazy" />
        <div className="carte monte">
          <h2>{contact.titre}</h2>
          <p>{contact.villes}</p>
          <p className="email">{contact.email}</p>
          <div className="liens">
            <a className="bouton" href={`mailto:${contact.email}`}><Mail />{contact.bouton}</a>
            {contact.instagram && <a className="bouton" href={contact.instagram} target="_blank" rel="noopener noreferrer"><Insta />{contact.boutonInstagram}</a>}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useTransitions()
  return <main><Accueil /><QuiSuisJe /><Videos /><Photos /><Contact /></main>
}
