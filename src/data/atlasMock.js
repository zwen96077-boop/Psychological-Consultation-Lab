export const radarData = {
  selfAwareness: 78,
  emotionalRegulation: 64,
  autonomy: 82,
  desireAwareness: 71,
  shadowIntegration: 59,
  relationalSecurity: 67,
  futureOrientation: 75,
}

export const radarDimensions = [
  { key: 'selfAwareness', label: 'Self-Awareness' },
  { key: 'emotionalRegulation', label: 'Emotional Regulation' },
  { key: 'autonomy', label: 'Autonomy' },
  { key: 'desireAwareness', label: 'Desire Awareness' },
  { key: 'shadowIntegration', label: 'Shadow Integration' },
  { key: 'relationalSecurity', label: 'Relational Security' },
  { key: 'futureOrientation', label: 'Future Orientation' },
]

export const psychologicalSummary = {
  title: 'Cross-Lens Synthesis',
  body: `Across your conversations in the four chambers, a pattern emerges: you tend to approach inner questions with intellectual clarity while leaving emotional undercurrents partially unexamined. Jung's lens reveals active symbol-work; Adler's suggests a strong future orientation masked by perfectionist striving; Freud's archive points to recurring themes of guarded desire; Lacan's mirror reflects a sophisticated but distant relationship to your own wanting.

This is not a diagnosis — it is a map of recurring motifs across perspectives.`,
  highlights: [
    'Strong autonomy and self-reflective capacity',
    'Shadow material present but not yet fully integrated',
    'Relational security shows gradual improvement over sessions',
    'Desire awareness remains the least developed dimension',
  ],
}

export const trajectoryData = [
  { period: 'Week 1', selfAwareness: 62, shadowIntegration: 45, futureOrientation: 58 },
  { period: 'Week 2', selfAwareness: 68, shadowIntegration: 50, futureOrientation: 63 },
  { period: 'Week 3', selfAwareness: 72, shadowIntegration: 54, futureOrientation: 68 },
  { period: 'Week 4', selfAwareness: 78, shadowIntegration: 59, futureOrientation: 75 },
]

export const patternHistory = [
  {
    id: 1,
    date: '2026-06-18',
    lens: 'Jung',
    theme: 'Recurring water imagery in dreams',
    insight: 'Symbol of unconscious depth seeking acknowledgment',
  },
  {
    id: 2,
    date: '2026-06-20',
    lens: 'Adler',
    theme: 'Perfectionism as compensation',
    insight: 'Striving pattern linked to early belonging concerns',
  },
  {
    id: 3,
    date: '2026-06-22',
    lens: 'Freud',
    theme: 'Ambivalence toward authority figures',
    insight: 'Repressed conflict surfacing in relational narratives',
  },
  {
    id: 4,
    date: '2026-06-24',
    lens: 'Lacan',
    theme: 'Identity constructed through others\' gaze',
    insight: 'Desire organized around recognition rather than need',
  },
]
