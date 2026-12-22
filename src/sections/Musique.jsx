import { basculerMusique, useMusique } from '../musique.js'
import { useTextes } from '../contenu/langue.jsx'
import { Note } from '../Icones.jsx'

export default function Musique() {
  const t = useTextes().nav
  const active = useMusique()
  return <button type="button" className="musique" aria-pressed={active} aria-label={t.musique} title={active ? t.couperMusique : t.lancerMusique} onClick={basculerMusique}><Note active={active} /></button>
}
