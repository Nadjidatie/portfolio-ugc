const t = { stroke: '#32101f', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

// Logo officiel de Claude (tracé d'origine, viewBox 24 × 24)
const logoClaude = 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'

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
      <rect x="8" y="8" width="84" height="84" rx="16" fill="#fff6f2" />
      <path d={logoClaude} transform="translate(21.2 21.2) scale(2.4)" fill="#d97757" stroke="none" />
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
export const Note = ({ active }) => <svg {...trait}><path d="M9 17.5V6l10-2v11.5" /><circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" /><circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />{!active && <path d="M3.5 3.5l17 17" />}</svg>
export const Croix = () => <svg {...trait}><path d="M6 6l12 12M18 6L6 18" /></svg>
