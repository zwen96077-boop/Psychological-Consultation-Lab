import './ThinkerIcon.css'

const iconPaths = {
  jung: (
    <>
      <circle cx="50" cy="50" r="38" fill="var(--icon-bg, #dce8e3)" />
      <circle cx="50" cy="44" r="14" fill="none" stroke="var(--icon-accent, #5a7a6e)" strokeWidth="2" />
      <path d="M36 68 Q50 58 64 68" fill="none" stroke="var(--icon-accent, #5a7a6e)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="42" r="2" fill="var(--icon-accent, #5a7a6e)" />
      <circle cx="56" cy="42" r="2" fill="var(--icon-accent, #5a7a6e)" />
      <path d="M50 20 L50 12 M38 24 L32 18 M62 24 L68 18" stroke="var(--icon-accent, #5a7a6e)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </>
  ),
  adler: (
    <>
      <circle cx="50" cy="50" r="38" fill="var(--icon-bg, #ebe4d8)" />
      <rect x="38" y="32" width="24" height="24" rx="4" fill="none" stroke="var(--icon-accent, #8b7355)" strokeWidth="2" />
      <path d="M44 56 L50 48 L56 56" fill="none" stroke="var(--icon-accent, #8b7355)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="42" r="2" fill="var(--icon-accent, #8b7355)" />
      <circle cx="56" cy="42" r="2" fill="var(--icon-accent, #8b7355)" />
      <line x1="50" y1="68" x2="50" y2="76" stroke="var(--icon-accent, #8b7355)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </>
  ),
  freud: (
    <>
      <circle cx="50" cy="50" r="38" fill="var(--icon-bg, #e8dfe2)" />
      <ellipse cx="50" cy="48" rx="16" ry="18" fill="none" stroke="var(--icon-accent, #6b4f5a)" strokeWidth="2" />
      <path d="M34 62 Q50 72 66 62" fill="var(--icon-accent, #6b4f5a)" opacity="0.3" />
      <path d="M38 68 Q50 78 62 68" fill="none" stroke="var(--icon-accent, #6b4f5a)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="46" r="2" fill="var(--icon-accent, #6b4f5a)" />
      <circle cx="56" cy="46" r="2" fill="var(--icon-accent, #6b4f5a)" />
    </>
  ),
  lacan: (
    <>
      <circle cx="50" cy="50" r="38" fill="var(--icon-bg, #dce3ed)" />
      <path d="M50 12 A38 38 0 0 1 50 88 Z" fill="var(--icon-accent, #4a6080)" opacity="0.15" />
      <path d="M50 12 A38 38 0 0 0 50 88 Z" fill="#c4a832" opacity="0.12" />
      <circle cx="50" cy="46" r="14" fill="none" stroke="var(--icon-accent, #4a6080)" strokeWidth="2" />
      <circle cx="44" cy="44" r="2" fill="var(--icon-accent, #4a6080)" />
      <circle cx="56" cy="44" r="2" fill="#c4a832" />
      <path d="M42 58 Q50 52 58 58" fill="none" stroke="var(--icon-accent, #4a6080)" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
}

export default function ThinkerIcon({ thinkerId, size = 'md', className = '' }) {
  return (
    <div className={`thinker-icon thinker-icon--${size} ${className}`} data-thinker={thinkerId}>
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {iconPaths[thinkerId]}
      </svg>
    </div>
  )
}
