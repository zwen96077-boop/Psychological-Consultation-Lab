/**
 * POST /api/chat — streams assistant reply as plain text chunks.
 */

export async function streamChatReply({
  characterId,
  message,
  history = [],
  onChunk,
  onDone,
  signal,
}) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ characterId, message, history }),
    signal,
  })

  const contentType = response.headers.get('content-type') ?? ''

  if (!response.ok) {
    if (contentType.includes('application/json')) {
      const data = await response.json().catch(() => ({}))
      throw new Error(data.error ?? 'Chat request failed')
    }
    throw new Error('Chat request failed')
  }

  if (!response.body) {
    throw new Error('No response body from chat API')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let fullText = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value, { stream: true })
    if (!chunk) continue

    fullText += chunk
    onChunk?.(fullText)
  }

  const trimmed = fullText.trim()
  if (!trimmed) {
    throw new Error('Empty response from chat API')
  }

  onDone?.(trimmed)
  return trimmed
}
