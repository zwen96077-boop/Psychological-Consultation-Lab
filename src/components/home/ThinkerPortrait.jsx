import './ThinkerPortrait.css'

const portraits = {
  jung: (
    <>
      <ellipse cx="100" cy="108" rx="72" ry="78" fill="#E8D5C4" />
      <path d="M28 95 Q28 55 55 48 Q72 44 100 48 Q128 44 145 48 Q172 55 172 95" fill="#2A2A2A" />
      <path d="M55 48 Q72 38 100 40 Q128 38 145 48 L145 72 Q100 68 55 72 Z" fill="#F5F0EB" />
      <circle cx="78" cy="102" r="5" fill="#2A2A2A" />
      <circle cx="122" cy="102" r="5" fill="#2A2A2A" />
      <path d="M88 128 Q100 134 112 128" fill="none" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="100" cy="175" rx="58" ry="12" fill="rgba(0,0,0,0.06)" />
    </>
  ),
  adler: (
    <>
      <ellipse cx="100" cy="108" rx="72" ry="78" fill="#E8D5C4" />
      <path d="M35 88 Q40 52 68 46 Q85 42 100 44 Q115 42 132 46 Q160 52 165 88" fill="#8B7355" opacity="0.85" />
      <circle cx="78" cy="102" r="5" fill="#2A2A2A" />
      <circle cx="122" cy="98" r="18" fill="none" stroke="#5A8A62" strokeWidth="3" />
      <circle cx="122" cy="98" r="4" fill="#2A2A2A" />
      <path d="M72 128 Q100 122 128 128 L120 138 Q100 132 80 138 Z" fill="#F5F0EB" />
      <ellipse cx="100" cy="175" rx="58" ry="12" fill="rgba(0,0,0,0.06)" />
    </>
  ),
  freud: (
    <>
      <ellipse cx="100" cy="108" rx="72" ry="78" fill="#E8D5C4" />
      <path d="M30 92 Q32 54 58 48 Q78 44 100 46 Q122 44 142 48 Q168 54 170 92" fill="#2A2A2A" />
      <path d="M58 48 Q78 40 100 42 Q122 40 142 48 L142 70 Q100 66 58 70 Z" fill="#F5F0EB" />
      <circle cx="78" cy="98" r="5" fill="#2A2A2A" />
      <circle cx="122" cy="98" r="5" fill="#2A2A2A" />
      <path d="M62 118 Q100 148 138 118 L138 148 Q100 162 62 148 Z" fill="#F5F0EB" />
      <path d="M68 118 Q100 108 132 118" fill="none" stroke="#C4B5A8" strokeWidth="1.5" />
      <ellipse cx="100" cy="175" rx="58" ry="12" fill="rgba(0,0,0,0.06)" />
    </>
  ),
  lacan: (
    <>
      <ellipse cx="100" cy="108" rx="72" ry="78" fill="#E8D5C4" />
      <path d="M32 90 Q38 50 70 46 Q88 42 100 44" fill="#2A2A2A" />
      <path d="M100 44 Q112 42 130 46 Q162 50 168 90" fill="#2A2A2A" />
      <path d="M70 46 Q88 38 100 40 Q112 38 130 46 L130 68 Q100 64 70 68 Z" fill="#F5F0EB" />
      <circle cx="78" cy="100" r="16" fill="none" stroke="#4A6080" strokeWidth="3" />
      <circle cx="78" cy="100" r="4" fill="#2A2A2A" />
      <circle cx="122" cy="100" r="5" fill="#2A2A2A" />
      <path d="M88 132 Q100 140 112 132" fill="#C45C5C" stroke="#C45C5C" strokeWidth="2" />
      <ellipse cx="100" cy="175" rx="58" ry="12" fill="rgba(0,0,0,0.06)" />
    </>
  ),
}

export default function ThinkerPortrait({ thinkerId }) {
  return (
    <div className="thinker-portrait" data-thinker={thinkerId}>
      <div className="thinker-portrait__figure">
        <svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {portraits[thinkerId]}
        </svg>
      </div>
    </div>
  )
}
