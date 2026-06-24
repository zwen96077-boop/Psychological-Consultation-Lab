import { Router } from 'express'
import { prepareChatMessages, streamChatRequest } from '../lib/openaiChat.js'

const router = Router()

router.post('/chat', async (req, res) => {
  const { characterId, message, history } = req.body ?? {}

  if (!characterId || typeof characterId !== 'string') {
    return res.status(400).json({ error: 'characterId is required' })
  }

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'message is required' })
  }

  if (history !== undefined && !Array.isArray(history)) {
    return res.status(400).json({ error: 'history must be an array' })
  }

  try {
    prepareChatMessages({
      characterId,
      message: message.trim(),
      history: history ?? [],
    })
  } catch (error) {
    const status = error.status ?? 500
    console.error('[POST /api/chat]', error.message)
    return res.status(status).json({ error: error.message ?? 'Internal server error' })
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.flushHeaders?.()

  try {
    await streamChatRequest(
      {
        characterId,
        message: message.trim(),
        history: history ?? [],
      },
      (chunk) => {
        res.write(chunk)
      },
    )
    res.end()
  } catch (error) {
    console.error('[POST /api/chat stream]', error.message)

    if (!res.headersSent) {
      const status = error.status ?? 500
      return res.status(status).json({ error: error.message ?? 'Internal server error' })
    }

    res.end()
  }
})

export default router
