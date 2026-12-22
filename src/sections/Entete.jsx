import { useEffect, useRef, useState } from 'react'
import { nom } from '../contenu/commun.js'
import { useLangue } from '../contenu/langue.jsx'

function Langues() {
  const { langue, t, changer } = useLangue()
  return (
    <div className="langues" role="group" aria-label={t.nav.langue}>
      {[['fr', 'Français'], ['en', 'English']].map(([l, n]) => (
        <button key={l} type="button" lang={l} aria-label={n} aria-pressed={langue === l} onClick={() => langue !== l && changer(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}

export default function Entete() {
  const { t } = useLangue()
  const [etat, setEtat] = useState('') // '' en haut de page, 'cache' en descendant, 'plein' en remontant
  const [ouvert, setOuvert] = useState(false)
  const menu = useRef(null)

  useEffect(() => {
    let avant = scrollY
    const suivre = () => {
      const y = scrollY
      if (y < 40) setEtat('')
      else if (Math.abs(y - avant) > 6) setEtat(y > avant ? 'cache' : 'plein')
      if (Math.abs(y - avant) > 6) avant = y
    }
    addEventListener('scroll', suivre, { passive: true })
    return () => removeEventListener('scroll', suivre)
  }, [])

  useEffect(() => {
    const d = menu.current
    if (ouvert && !d.open) d.showModal()
    if (!ouvert && d.open) d.close()
  }, [ouvert])

  const liens = Object.entries(t.nav.liens)
  return (
    <>
      <a className="evitement" href="#contenu">{t.nav.aller}</a>
      <header className={`entete ${etat}`}>
        <a className="signature" href="#accueil" aria-label={t.nav.accueil}>{nom}</a>
        <nav aria-label={t.nav.principale}><ul>{liens.map(([id, n]) => <li key={id}><a href={`#${id}`}>{n}</a></li>)}</ul></nav>
        <Langues />
        <button type="button" className="ouvre-menu" aria-haspopup="dialog" aria-expanded={ouvert} onClick={() => setOuvert(true)}>{t.nav.menu}</button>
      </header>
      <dialog className="menu" ref={menu} aria-label={t.nav.menu} onClose={() => setOuvert(false)}>
        <div className="menu-haut"><span className="signature">{nom}</span><button type="button" onClick={() => setOuvert(false)}>{t.nav.fermer}</button></div>
        <ul>{liens.map(([id, n], i) => <li key={id} style={{ '--i': i }}><a href={`#${id}`} onClick={() => setOuvert(false)}>{n}</a></li>)}</ul>
        <Langues />
      </dialog>
    </>
  )
}
