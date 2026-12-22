import { useState } from 'react'
import { useTextes } from '../contenu/langue.jsx'

export default function Faq() {
  const t = useTextes().faq
  const [ouvert, setOuvert] = useState(0)
  return (
    <section className="faq" id="faq">
      <h2>{t.titre}</h2>
      <ul>
        {t.liste.map(([q, r], i) => (
          <li key={i} className={ouvert === i ? 'ouvert' : ''}>
            <h3><button type="button" aria-expanded={ouvert === i} aria-controls={`reponse-${i}`} onClick={() => setOuvert(ouvert === i ? null : i)}>{q}<i aria-hidden="true" /></button></h3>
            <div className="reponse" id={`reponse-${i}`} inert={ouvert !== i}><p>{r}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
