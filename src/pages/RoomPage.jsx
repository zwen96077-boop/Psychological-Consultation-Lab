import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { getThinkerById } from '../data/thinkers'
import RoomEntry from '../components/room/RoomEntry'
import ChatInterface from '../components/room/ChatInterface'
import Button from '../components/ui/Button'
import './RoomPage.css'

export default function RoomPage() {
  const { thinkerId } = useParams()
  const thinker = getThinkerById(thinkerId)
  const [phase, setPhase] = useState('entry')

  if (!thinker) {
    return <Navigate to="/" replace />
  }

  return (
    <div
      className={`room-page page-container room-page--${thinker.id}`}
      style={{ '--room-accent': thinker.accentColor }}
    >
      {phase === 'entry' ? (
        <RoomEntry thinker={thinker} onEnter={() => setPhase('chat')} />
      ) : (
        <>
          <div className="room-page__back">
            <Button variant="ghost" onClick={() => setPhase('entry')}>
              ← Back to Entry
            </Button>
          </div>
          <ChatInterface thinker={thinker} />
        </>
      )}
    </div>
  )
}
