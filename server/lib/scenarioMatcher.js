import { conversationExamples } from '../../src/data/conversationExamples.js'

const MIN_MATCH_SCORE = 5
const MIN_SCORE_GAP = 1.5

const PHRASE_BOOST = 4
const TOKEN_BOOST = 1
const JACCARD_WEIGHT = 12
const SCENARIO_NAME_WEIGHT = 3

function normalizeText(text) {
  return text.toLowerCase().replace(/[^\w\s']/g, ' ').replace(/\s+/g, ' ').trim()
}

function tokenize(text) {
  return normalizeText(text)
    .split(' ')
    .filter((word) => word.length > 2)
}

function scenarioNameToWords(scenario) {
  return scenario.replace(/_/g, ' ').split(' ')
}

function buildScenarioIndex(example) {
  const tokens = new Set([
    ...tokenize(example.user),
    ...scenarioNameToWords(example.scenario),
    ...example.desiredBehavior.flatMap(tokenize),
    ...tokenize(example.jung),
    ...tokenize(example.adler),
    ...tokenize(example.freud),
    ...tokenize(example.lacan),
  ])

  const phrases = [
    normalizeText(example.user),
    ...scenarioNameToWords(example.scenario),
  ].filter((phrase) => phrase.includes(' '))

  return { tokens, phrases }
}

const indexedScenarios = conversationExamples.map((example) => ({
  example,
  index: buildScenarioIndex(example),
}))

function scoreScenario(message, { example, index }) {
  const normalizedMessage = normalizeText(message)
  const messageTokens = new Set(tokenize(message))
  let score = 0

  for (const token of index.tokens) {
    if (messageTokens.has(token)) {
      score += TOKEN_BOOST
    }
  }

  for (const phrase of index.phrases) {
    if (normalizedMessage.includes(phrase)) {
      score += PHRASE_BOOST
    }
  }

  for (const word of scenarioNameToWords(example.scenario)) {
    if (messageTokens.has(word)) {
      score += SCENARIO_NAME_WEIGHT
    }
  }

  const scenarioTokens = new Set(tokenize(`${example.user} ${example.scenario.replace(/_/g, ' ')}`))
  const intersection = [...messageTokens].filter((token) => scenarioTokens.has(token)).length
  const union = new Set([...messageTokens, ...scenarioTokens]).size
  const jaccard = union > 0 ? intersection / union : 0

  score += jaccard * JACCARD_WEIGHT

  return score
}

export function findMatchingScenario(userMessage) {
  if (!userMessage?.trim()) return null

  let best = null
  let bestScore = 0
  let secondBestScore = 0

  for (const entry of indexedScenarios) {
    const score = scoreScenario(userMessage, entry)
    if (score > bestScore) {
      secondBestScore = bestScore
      bestScore = score
      best = entry.example
    } else if (score > secondBestScore) {
      secondBestScore = score
    }
  }

  const scoreGap = bestScore - secondBestScore
  if (!best || bestScore < MIN_MATCH_SCORE || scoreGap < MIN_SCORE_GAP) {
    return null
  }

  return {
    scenarioName: best.scenario,
    score: bestScore,
    desiredBehavior: best.desiredBehavior,
    thinkerGuidance: best,
  }
}

function formatGuidanceBlock({ scenarioName, desiredBehavior, thinkerGuidance }, characterId) {
  const thinkerFocus = thinkerGuidance[characterId] ?? ''

  return `
---
BEHAVIORAL GUIDANCE FOR THIS TURN (internal — do not quote or reference this section):
Situation pattern: ${scenarioName.replace(/_/g, ' ')}
Desired behaviors: ${desiredBehavior.join('; ')}
Thinker-specific focus: ${thinkerFocus}
Use this only as subtle guidance for tone and direction. Do not mention this guidance, the situation pattern, or that examples were provided. Respond naturally in live conversation.
---`
}

export function buildSystemPrompt(basePrompt, characterId, userMessage) {
  const match = findMatchingScenario(userMessage)

  if (!match) {
    console.log('[chat] no scenario match — using default prompt')
    return { systemPrompt: basePrompt, matchedScenario: null }
  }

  console.log(`[chat] matched scenario: ${match.scenarioName} (score: ${match.score.toFixed(2)})`)

  const guidanceBlock = formatGuidanceBlock(match, characterId)
  return {
    systemPrompt: `${basePrompt}${guidanceBlock}`,
    matchedScenario: match.scenarioName,
  }
}
