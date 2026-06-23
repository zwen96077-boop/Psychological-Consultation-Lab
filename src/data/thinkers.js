export const thinkers = [
  {
    id: 'jung',
    name: 'Carl Gustav Jung',
    shortName: 'Jung',
    years: '1875–1961',
    school: 'Analytical Psychology',
    roomName: 'The Chamber of Symbols',
    description:
      'Explore dreams, archetypes, symbols, shadow work, and the unconscious.',
    accentColor: 'var(--color-jung)',
    accentLight: 'var(--color-jung-light)',
    tags: ['Amplification', 'Shadow Work', 'Archetypes', 'Individuation'],
    entryText:
      'You are entering Jung\'s room of symbols, shadows, and the collective unconscious — a space where images speak before words.',
    themes: ['symbols', 'archetypes', 'dreams', 'shadow', 'individuation'],
    tone: 'reflective, poetic, calm',
  },
  {
    id: 'adler',
    name: 'Alfred Adler',
    shortName: 'Adler',
    years: '1870–1937',
    school: 'Individual Psychology',
    roomName: 'The Studio of Becoming',
    description:
      'Explore purpose, courage, inferiority, belonging, and personal growth.',
    accentColor: 'var(--color-adler)',
    accentLight: 'var(--color-adler-light)',
    tags: ['Courage', 'Belonging', 'Purpose', 'Growth'],
    entryText:
      'You are entering Adler\'s studio of becoming — a workshop where inferiority transforms into courage and direction.',
    themes: ['courage', 'purpose', 'belonging', 'inferiority', 'growth'],
    tone: 'encouraging, practical, future-oriented',
  },
  {
    id: 'freud',
    name: 'Sigmund Freud',
    shortName: 'Freud',
    years: '1856–1939',
    school: 'Psychoanalysis',
    roomName: 'The Archive of Desire',
    description:
      'Explore desire, repression, conflict, memory, and hidden motives.',
    accentColor: 'var(--color-freud)',
    accentLight: 'var(--color-freud-light)',
    tags: ['Repression', 'Desire', 'Conflict', 'Memory'],
    entryText:
      'You are entering Freud\'s archive of desire — where what is hidden returns, and every symptom carries a message.',
    themes: ['desire', 'repression', 'conflict', 'memory'],
    tone: 'analytical, direct, interpretive',
  },
  {
    id: 'lacan',
    name: 'Jacques Lacan',
    shortName: 'Lacan',
    years: '1901–1981',
    school: 'Lacanian Psychoanalysis',
    roomName: 'The Mirror Room',
    description:
      'Explore language, identity, desire, lack, and the gaze.',
    accentColor: 'var(--color-lacan)',
    accentLight: 'var(--color-lacan-light)',
    tags: ['Language', 'Identity', 'Lack', 'The Gaze'],
    entryText:
      'You are entering Lacan\'s mirror room — where identity is formed in language, and desire is always desire for something else.',
    themes: ['language', 'identity', 'desire', 'lack', 'the gaze'],
    tone: 'abstract, philosophical, intellectually challenging',
  },
]

export function getThinkerById(id) {
  return thinkers.find((t) => t.id === id)
}
