import { Link } from 'react-router-dom'
import ThinkerIcon from '../ui/ThinkerIcon'
import './ChamberCard.css'

export default function ChamberCard({ thinker }) {
  return (
    <article className="chamber-card" style={{ '--card-accent': thinker.accentColor }}>
      <div className="chamber-card__icon">
        <ThinkerIcon thinkerId={thinker.id} size="md" />
      </div>

      <div className="chamber-card__content">
        <p className="chamber-card__years mono-label">{thinker.years}</p>
        <h3 className="chamber-card__name">{thinker.shortName}</h3>
        <p className="chamber-card__school">{thinker.school}</p>
        <h4 className="chamber-card__room mono-label">{thinker.roomName}</h4>
        <p className="chamber-card__desc">{thinker.description}</p>
      </div>

      <Link to={`/room/${thinker.id}`} className="chamber-card__enter">
        Enter
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
