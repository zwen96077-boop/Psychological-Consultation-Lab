import { getThinkerPrompt } from '../../src/prompts/index.js'
import { buildSystemPrompt } from './scenarioMatcher.js'

const VALID_CHARACTER_IDS = new Set(['jung', 'adler', 'freud', 'lacan'])
const MAX_HISTORY_MESSAGES = 20
const MAX_MESSAGE_LENGTH = 4000
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? 'gpt-4o-mini'

function createHttpError(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}

function sanitizeHistory(history) {
  return history
    .filter(
      (msg) =>
        msg &&
        (msg.role === 'user' || msg.role === 'assistant') &&
        typeof msg.content === 'string' &&
        msg.content.trim(),
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
}

export function prepareChatMessages({ characterId, message, history }) {
  if (!VALID_CHARACTER_IDS.has(characterId)) {
    throw createHttpError(400, 'Invalid characterId')
  }

  if (!process.env.OPENAI_API_KEY) {
    throw createHttpError(503, 'OpenAI API key is not configured')
  }

  const basePrompt = getThinkerPrompt(characterId)
  const { systemPrompt, matchedScenario } = buildSystemPrompt(basePrompt, characterId, message)
  const sanitizedHistory = sanitizeHistory(history)
  const userMessage = message.slice(0, MAX_MESSAGE_LENGTH)

  const openaiMessages = [
    { role: 'system', content: systemPrompt },
    ...sanitizedHistory,
    { role: 'user', content: userMessage },
  ]

  return { openaiMessages, matchedScenario }
}

function parseOpenAiSseLines(buffer) {
  const lines = buffer.split('\n')
  const remainder = lines.pop() ?? ''
  const chunks = []

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed.startsWith('data: ')) continue

    const payload = trimmed.slice(6)
    if (payload === '[DONE]') continue

    try {
      const parsed = JSON.parse(payload)
      const text = parsed.choices?.[0]?.delta?.content
      if (text) chunks.push(text)
    } catch {
      // Skip malformed SSE frames
    }
  }

  return { chunks, remainder }
}

export async function streamChatRequest({ characterId, message, history }, writeChunk) {
  const { openaiMessages } = prepareChatMessages({ characterId, message, history })

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: openaiMessages,
      temperature: 0.9,
      max_tokens: 70,
      stream: true,
    }),
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}))
    const apiMessage = errorBody?.error?.message ?? response.statusText
    throw createHttpError(502, `OpenAI request failed: ${apiMessage}`)
  }

  if (!response.body) {
    throw createHttpError(502, 'OpenAI returned no response body')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let fullText = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const { chunks, remainder } = parseOpenAiSseLines(buffer)
    buffer = remainder

    for (const chunk of chunks) {
      fullText += chunk
      writeChunk(chunk)
    }
  }

  const trimmed = fullText.trim()
  if (!trimmed) {
    throw createHttpError(502, 'OpenAI returned an empty response')
  }

  return trimmed
}
