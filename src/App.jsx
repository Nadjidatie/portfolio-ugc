import { useEffect } from 'react'
import { ScrollTrigger } from './anim.js'
import { FournisseurLangue, useLangue } from './contenu/langue.jsx'
import Entete from './sections/Entete.jsx'
import Hero from './sections/Hero.jsx'
import Univers from './sections/Univers.jsx'
import Videos from './sections/Videos.jsx'
import Services from './sections/Services.jsx'
import Photos from './sections/Photos.jsx'
import Apropos from './sections/Apropos.jsx'
import Methode from './sections/Methode.jsx'
import Faq from './sections/Faq.jsx'
import Musique from './sections/Musique.jsx'
import { Contact, Pied } from './sections/Contact.jsx'

function Page() {
  const { langue } = useLangue()
  // Les textes et les polices changent la hauteur de la page : on recalcule les repères.
  useEffect(() => {
    const m = setTimeout(() => ScrollTrigger.refresh(), 60)
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    return () => clearTimeout(m)
  }, [langue])
  return (
    <>
      <Entete />
      <main id="contenu"><Hero /><Univers /><Videos /><Services /><Photos /><Apropos /><Methode /><Faq /><Contact /></main>
      <Pied />
      <Musique />
    </>
  )
}

export default function App() {
  return <FournisseurLangue><Page /></FournisseurLangue>
}
