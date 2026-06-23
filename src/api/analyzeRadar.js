import { radarData, psychologicalSummary, trajectoryData, patternHistory } from '../data/atlasMock'

/**
 * POST /api/analyze-radar
 * Placeholder for Atlas analysis integration.
 *
 * Future payload:
 * { conversations: [...], thinkerIds: [...] }
 */

export async function analyzeRadar(conversations = []) {
  await new Promise((resolve) => setTimeout(resolve, 600))

  return {
    radar: radarData,
    summary: psychologicalSummary,
    trajectory: trajectoryData,
    patterns: patternHistory,
    meta: {
      conversationCount: conversations.length,
      mock: true,
      analyzedAt: new Date().toISOString(),
    },
  }
}

export async function fetchAnalyzeRadarAPI(payload) {
  try {
    const response = await fetch('/api/analyze-radar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) throw new Error('API unavailable')
    return response.json()
  } catch {
    return analyzeRadar(payload?.conversations ?? [])
  }
}
