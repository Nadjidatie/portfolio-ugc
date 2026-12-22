import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import fr from './fr.js'
import en from './en.js'

const textes = { fr, en }
const Langue = createContext(null)
export const useLangue = () => useContext(Langue)
export const useTextes = () => useContext(Langue).t

function depart() {
  const url = new URLSearchParams(location.search).get('lang')
  if (textes[url]) return url
  try { const g = localStorage.getItem('langue'); if (textes[g]) return g } catch { /* stockage bloqué */ }
  return (navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en'
}

export function FournisseurLangue({ children }) {
  const [langue, setLangue] = useState(depart)
  const t = textes[langue]

  useEffect(() => {
    document.documentElement.lang = langue
    document.title = t.meta.titre
    for (const s of ['meta[name=description]', 'meta[property="og:description"]']) document.querySelector(s)?.setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.titre)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', langue === 'fr' ? 'fr_FR' : 'en_GB')
  }, [langue, t])

  // La nouvelle langue se déroule par-dessus l'ancienne, comme un fond de papier.
  const changer = useCallback((l) => {
    try { localStorage.setItem('langue', l) } catch { /* stockage bloqué */ }
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(() => flushSync(() => setLangue(l)))
    else setLangue(l)
  }, [])

  return <Langue.Provider value={{ langue, t, changer }}>{children}</Langue.Provider>
}
