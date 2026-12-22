import { useEffect, useRef, useState } from 'react'
import { gsap, useAnim } from '../anim.js'
import { email, instagram, nom, pseudo } from '../contenu/commun.js'
import { useTextes } from '../contenu/langue.jsx'
import { Insta, Mail } from '../Icones.jsx'

export function Contact() {
  const t = useTextes().contact
  const [choix, setChoix] = useState(0)
  const [copie, setCopie] = useState(false)
  useEffect(() => {
    if (!copie) return
    const m = setTimeout(() => setCopie(false), 2500)
    return () => clearTimeout(m)
  }, [copie])
  const mot = t.choix[choix]
  const lien = `mailto:${email}?subject=${encodeURIComponent(t.objet(mot))}&body=${encodeURIComponent(t.message(mot))}`
  return (
    <section className="contact fond-cerise" id="contact">
      <h2>{t.titre} <span className="mot-geant"><span key={mot}>{mot}<i>?</i></span></span></h2>
      <div className="contact-bas">
        <fieldset>
          <legend>{t.aide}</legend>
          {t.choix.map((m, i) => <label key={i}><input type="radio" name="envie" checked={choix === i} onChange={() => setChoix(i)} /><span>{m}</span></label>)}
        </fieldset>
        <div className="actions">
          <a className="bouton plein" href={lien}><Mail />{t.bouton}</a>
          <a className="bouton" href={instagram} target="_blank" rel="noopener noreferrer"><Insta />{t.insta}</a>
        </div>
        <p className="adresse"><a href={`mailto:${email}`}>{email}</a>
          <button type="button" onClick={() => navigator.clipboard?.writeText(email).then(() => setCopie(true), () => {})}><span aria-live="polite">{copie ? t.copie : t.copier}</span></button></p>
      </div>
    </section>
  )
}

export function Pied() {
  const t = useTextes()
  const ref = useRef(null)
  useAnim(ref, () => {
    // La signature s'écrit de gauche à droite.
    gsap.fromTo('.paraphe', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: document.getElementById('contact'), start: 'bottom 88%', end: 'bottom 25%', scrub: 0.5 } })
  })
  return (
    <footer className="pied fond-prune" ref={ref}>
      <div className="pied-haut">
        <p className="pied-role">{t.pied.role}<br />{t.pied.lieu}</p>
        <nav aria-label={t.nav.bas}><ul>{Object.entries(t.nav.liens).map(([id, n]) => <li key={id}><a href={`#${id}`}>{n}</a></li>)}</ul></nav>
        <ul><li><a href={`mailto:${email}`}>{email}</a></li><li><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram {pseudo}</a></li></ul>
      </div>
      <img className="paraphe" src="./signature.png" alt={nom} width="1391" height="566" />
      <div className="pied-bas"><p>© 2026 {nom} — {t.pied.droits}</p><a href="#accueil">{t.pied.haut}</a></div>
    </footer>
  )
}
