const STORAGE_KEYS = {
  jung: 'inner-lab-chat-jung',
  adler: 'inner-lab-chat-adler',
  freud: 'inner-lab-chat-freud',
  lacan: 'inner-lab-chat-lacan',
}

export function getChatStorageKey(thinkerId) {
  return STORAGE_KEYS[thinkerId] ?? `inner-lab-chat-${thinkerId}`
}

export function loadChatHistory(thinkerId) {
  try {
    const raw = localStorage.getItem(getChatStorageKey(thinkerId))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null
    return parsed.filter(
      (msg) => msg && (msg.role === 'user' || msg.role === 'assistant') && typeof msg.content === 'string',
    )
  } catch {
    return null
  }
}

export function saveChatHistory(thinkerId, messages) {
  try {
    localStorage.setItem(getChatStorageKey(thinkerId), JSON.stringify(messages))
  } catch {
    // Storage full or unavailable — fail silently
  }
}

export function createWelcomeMessage(thinker) {
  return {
    role: 'assistant',
    content: `Welcome to ${thinker.roomName}. Share your inner question — I will explore it through the lens of ${thinker.school.toLowerCase()}.`,
  }
}

export function loadInitialMessages(thinker) {
  const saved = loadChatHistory(thinker.id)
  if (saved?.length) return saved
  return [createWelcomeMessage(thinker)]
}
