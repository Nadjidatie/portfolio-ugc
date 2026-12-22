const t = { stroke: '#32101f', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

// Soleil à douze branches, pour Claude
const etoile = `M${Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 ? 9 : i % 4 ? 22 : 26
  const a = (i * Math.PI) / 12
  return `${(50 + r * Math.sin(a)).toFixed(1)} ${(43 - r * Math.cos(a)).toFixed(1)}`
}).join('L')}z`

const dessins = {
  iphone: (
    <g {...t}>
      <rect x="29" y="6" width="42" height="88" rx="9" fill="#c01630" />
      <rect x="34" y="12" width="32" height="76" rx="5" fill="#f7d76b" />
      <path d="M45 17h10M38 60l22-34M44 72l18-28" />
    </g>
  ),
  trepied: (
    <g {...t}>
      <rect x="36" y="6" width="28" height="18" rx="4" fill="#f5b8c2" />
      <path d="M50 24v14M50 42L26 94M50 42l24 52M50 42v44M37 70h26" />
      <circle cx="50" cy="40" r="5" fill="#c01630" />
    </g>
  ),
  microphone: (
    <g {...t}>
      <rect x="36" y="6" width="28" height="48" rx="14" fill="#c01630" />
      <path d="M26 40v4a24 24 0 0 0 48 0v-4M50 68v22M34 92h32M43 20h14M43 29h14" />
    </g>
  ),
  led: (
    <g {...t}>
      <path d="M50 62v18M50 80L32 94M50 80l18 14M50 80v13" />
      <rect x="14" y="6" width="72" height="56" rx="7" fill="#f5b8c2" />
      {[0, 1, 2, 3, 4].flatMap((x) => [0, 1, 2, 3].map((y) => <circle key={`${x}${y}`} cx={26 + 12 * x} cy={16 + 12 * y} r="3.2" fill="#f7d76b" strokeWidth="1.2" />))}
    </g>
  ),
  fonds: (
    <g {...t}>
      <rect x="32" y="12" width="36" height="74" rx="4" fill="#c01630" transform="rotate(-20 50 90)" />
      <rect x="32" y="12" width="36" height="74" rx="4" fill="#f5b8c2" />
      <rect x="32" y="12" width="36" height="74" rx="4" fill="#f7d76b" transform="rotate(20 50 90)" />
    </g>
  ),
  decoration: (
    <g {...t}>
      <path d="M50 54c0-14-1-24 0-32M50 54C46 42 38 34 30 29M50 54c4-12 11-20 21-25" />
      <path d="M50 22c-8-4-8-13 0-17c8 4 8 13 0 17zM30 29c-9 1-14-5-11-13c9-1 14 5 11 13zM71 29c-2-8 3-14 12-12c2 9-4 14-12 12z" fill="#f5b8c2" />
      <path d="M41 54h18c0 8 12 12 12 24c0 10-8 16-21 16s-21-6-21-16c0-12 12-16 12-24z" fill="#c01630" />
    </g>
  ),
  claude: (
    <g {...t}>
      <path d="M17 10h66a9 9 0 0 1 9 9v48a9 9 0 0 1-9 9H46L28 93V76H17a9 9 0 0 1-9-9V19a9 9 0 0 1 9-9z" fill="#f7d76b" />
      <path d={etoile} fill="#c01630" />
    </g>
  ),
}

export const Icone = ({ nom }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">{dessins[nom]}</svg>
)

export const Son = ({ actif }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
    {actif ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
  </svg>
)

export const Lecture = ({ enCours }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    {enCours ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7l-11 7z" />}
  </svg>
)

const trait = { viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Revoir = () => <svg {...trait}><path d="M5 5v5h5M5.6 10a7.5 7.5 0 1 1-.8 5" /></svg>
export const Mail = () => <svg {...trait}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6l8.5-6" /></svg>
export const Insta = () => <svg {...trait}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M16.8 7.2v.01" /></svg>
export const Vers = () => <svg {...trait}><path d="M4 12h15M13 6l6 6l-6 6" /></svg>
export const Croix = () => <svg {...trait}><path d="M6 6l12 12M18 6L6 18" /></svg>
