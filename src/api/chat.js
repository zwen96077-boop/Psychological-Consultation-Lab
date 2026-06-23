import { getThinkerPrompt } from '../prompts'
import { getMockThinkerReply } from '../utils/mockReplies'

/**
 * POST /api/chat
 * Placeholder for OpenAI conversation integration.
 *
 * Future payload:
 * { thinkerId, messages: [{ role, content }] }
 */

export async function sendChatMessage({ thinkerId, messages }) {
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 600))

  const systemPrompt = getThinkerPrompt(thinkerId)
  const userMessage = messages[messages.length - 1]?.content ?? ''
  const reply = getMockThinkerReply(thinkerId)

  return {
    role: 'assistant',
    content: reply,
    meta: {
      thinkerId,
      systemPromptUsed: systemPrompt.slice(0, 80) + '…',
      userMessageLength: userMessage.length,
      mock: true,
    },
  }
}

export async function fetchChatAPI(payload) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) throw new Error('API unavailable')
    return response.json()
  } catch {
    return sendChatMessage(payload)
  }
}
