import { useState } from 'react'
import ThinkerIcon from '../ui/ThinkerIcon'
import TagPill from '../ui/TagPill'
import Button from '../ui/Button'
import './RoomEntry.css'

export default function RoomEntry({ thinker, onEnter }) {
  const [activeTag, setActiveTag] = useState(0)

  return (
    <section className="room-entry" style={{ '--room-accent': thinker.accentColor }}>
      <div className="room-entry__circle">
        <ThinkerIcon thinkerId={thinker.id} size="xl" />
      </div>

      <div className="room-entry__content">
        <p className="mono-label room-entry__school">{thinker.school}</p>
        <h1 className="room-entry__name">{thinker.name}</h1>
        <h2 className="room-entry__room mono-label">{thinker.roomName}</h2>
        <p className="room-entry__text">{thinker.entryText}</p>

        <div className="room-entry__tags">
          {thinker.tags.map((tag, i) => (
            <button
              key={tag}
              type="button"
              className={`room-entry__tag-btn ${i === activeTag ? 'room-entry__tag-btn--active' : ''}`}
              onClick={() => setActiveTag(i)}
            >
              <TagPill accent={thinker.accentLight}>{tag}</TagPill>
            </button>
          ))}
        </div>

        <div className="room-entry__dots" aria-hidden="true">
          {thinker.tags.map((_, i) => (
            <span
              key={i}
              className={`room-entry__dot ${i === activeTag ? 'room-entry__dot--active' : ''}`}
            />
          ))}
        </div>

        <Button variant="primary" showArrow onClick={onEnter}>
          Begin Conversation
        </Button>
      </div>
    </section>
  )
}
