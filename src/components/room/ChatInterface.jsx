import { useState, useRef, useEffect, useCallback } from 'react'
import ThinkerIcon from '../ui/ThinkerIcon'
import { getMockThinkerReply } from '../../utils/mockReplies'
import { loadInitialMessages, saveChatHistory } from '../../utils/chatStorage'
import { useTypewriter } from '../../hooks/useTypewriter'
import './ChatInterface.css'

function ChatMessage({ message, thinkerId, showCursor = false }) {
  const isUser = message.role === 'user'

  return (
    <div className={`chat-msg ${isUser ? 'chat-msg--user' : 'chat-msg--assistant'}`}>
      {!isUser && (
        <div className="chat-msg__avatar">
          <ThinkerIcon thinkerId={thinkerId} size="sm" />
        </div>
      )}
      <div className="chat-msg__bubble">
        <p>
          {message.content}
          {showCursor && <span className="chat-msg__cursor" aria-hidden="true">|</span>}
        </p>
      </div>
    </div>
  )
}

function ThinkingIndicator({ thinkerId }) {
  return (
    <div className="chat-msg chat-msg--assistant">
      <div className="chat-msg__avatar">
        <ThinkerIcon thinkerId={thinkerId} size="sm" />
      </div>
      <div className="chat-msg__bubble chat-msg__bubble--typing">
        <span /><span /><span />
      </div>
    </div>
  )
}

export default function ChatInterface({ thinker }) {
  const [messages, setMessages] = useState(() => loadInitialMessages(thinker))
  const [input, setInput] = useState('')
  const [replyPhase, setReplyPhase] = useState('idle')
  const [pendingReply, setPendingReply] = useState('')
  const messagesEndRef = useRef(null)
  const thinkerIdRef = useRef(thinker.id)

  const isBusy = replyPhase !== 'idle'

  const handleTypewriterComplete = useCallback(
    (fullText) => {
      setMessages((prev) => {
        const next = [...prev, { role: 'assistant', content: fullText }]
        saveChatHistory(thinkerIdRef.current, next)
        return next
      })
      setPendingReply('')
      setReplyPhase('idle')
    },
    [],
  )

  const { displayed: typedText } = useTypewriter(pendingReply, {
    speed: 22,
    enabled: replyPhase === 'typing',
    onComplete: handleTypewriterComplete,
  })

  useEffect(() => {
    thinkerIdRef.current = thinker.id
    setMessages(loadInitialMessages(thinker))
    setInput('')
    setReplyPhase('idle')
    setPendingReply('')
  }, [thinker])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typedText, replyPhase])

  function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isBusy) return

    const userMsg = { role: 'user', content: text }
    setMessages((prev) => {
      const next = [...prev, userMsg]
      saveChatHistory(thinker.id, next)
      return next
    })
    setInput('')
    setReplyPhase('thinking')

    setTimeout(() => {
      const reply = getMockThinkerReply(thinker.id)
      setPendingReply(reply)
      setReplyPhase('typing')
    }, 650)
  }

  return (
    <div className="chat" style={{ '--room-accent': thinker.accentColor }}>
      <header className="chat__header">
        <ThinkerIcon thinkerId={thinker.id} size="sm" />
        <div>
          <h2 className="chat__title">{thinker.shortName}</h2>
          <p className="chat__subtitle mono-label">{thinker.roomName}</p>
        </div>
      </header>

      <div className="chat__scene" aria-hidden="true">
        <div className="chat__plane">
          <div className="chat__object chat__object--1" />
          <div className="chat__object chat__object--2" />
          <div className="chat__object chat__object--3" />
        </div>
      </div>

      <div className="chat__messages">
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} thinkerId={thinker.id} />
        ))}
        {replyPhase === 'thinking' && <ThinkingIndicator thinkerId={thinker.id} />}
        {replyPhase === 'typing' && (
          <ChatMessage
            message={{ role: 'assistant', content: typedText }}
            thinkerId={thinker.id}
            showCursor
          />
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat__input-area" onSubmit={handleSend}>
        {isBusy && (
          <span className="chat__status mono-label" aria-live="polite">
            {replyPhase === 'thinking' ? 'Thinking…' : 'Writing…'}
          </span>
        )}
        <input
          type="text"
          className="chat__input"
          placeholder="Share your inner question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isBusy}
        />
        <button type="submit" className="chat__send" disabled={isBusy || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  )
}
