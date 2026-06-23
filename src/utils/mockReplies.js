/**
 * Mock thinker replies for local chat state.
 * Replace with /api/chat when OpenAI integration is added.
 */

const mockResponses = {
  jung: [
    'What image or symbol first arises when you hold this question in silence? The unconscious often speaks in metaphor before it finds words — notice what returns.',
    'Consider whether what troubles you might be a shadow aspect: something you have turned away from that now seeks integration into wholeness.',
    'Dreams carry compensatory wisdom the waking mind resists. Have any recent images — water, doors, figures — returned to you without explanation?',
    'Every inner conflict may mirror an archetypal pattern older than your personal history. What ancient story does your situation resemble?',
  ],
  adler: [
    'What purpose would be served by facing this question with courage rather than avoidance? Growth often begins precisely at the edge of discomfort.',
    'Belonging and striving are deeply connected. Where do you feel you must prove yourself — and what would change if you simply belonged as you are?',
    'This sounds like a moment of becoming. What small, concrete act of courage could move you toward the person you wish to become?',
    'Inferiority feelings often disguise a hidden goal. What are you really striving toward beneath the doubt you describe?',
  ],
  freud: [
    'What might you be unwilling to acknowledge about this situation? Repression rarely destroys desire — it returns as symptom, dream, or repetition.',
    'Consider the conflict between what you want and what you permit yourself to want. Desire does not vanish; it finds indirect expression.',
    'Memory is not a neutral archive. What from the past might be organizing your present response without your full conscious awareness?',
    'Where do you detect ambivalence — two wishes pulling in opposite directions? That tension often marks the true center of the conflict.',
  ],
  lacan: [
    'Whose desire are you trying to fulfill — your own, or an Other\'s imagined expectation? Identity is often formed in the space of that very question.',
    'Language both reveals and conceals. What cannot be said directly about this situation, and how does that unsaid residue shape your experience?',
    'The gaze of the Other organizes how we see ourselves. Where do you feel watched, judged, or insufficient in this matter?',
    'Desire is always desire for something else — never fully satisfied by its object. What lack might your question be circling without naming?',
  ],
}

const responseIndex = {}

export function getMockThinkerReply(thinkerId) {
  const responses = mockResponses[thinkerId] ?? mockResponses.jung
  const idx = responseIndex[thinkerId] ?? 0
  responseIndex[thinkerId] = (idx + 1) % responses.length
  return responses[idx]
}
