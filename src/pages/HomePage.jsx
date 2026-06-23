import { Link } from 'react-router-dom'
import { thinkers } from '../data/thinkers'
import ThinkerPortrait from '../components/home/ThinkerPortrait'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="exhibition">
      <div className="exhibition__floor" aria-hidden="true" />

      <header className="exhibition__hero">
        <p className="mono-label exhibition__label">An AI Psychological Consultation Lab</p>
        <h1 className="exhibition__title">The Inner Lab</h1>
        <p className="exhibition__subtitle">
          Choose a psychological lens and enter the room after hours.
        </p>
      </header>

      <section className="exhibition__gallery" aria-label="Choose a psychological lens">
        {thinkers.map((thinker) => (
          <Link
            key={thinker.id}
            to={`/room/${thinker.id}`}
            className="exhibition__figure-wrap"
            data-thinker={thinker.id}
          >
            <ThinkerPortrait thinkerId={thinker.id} />
            <h2 className="exhibition__name">{thinker.shortName}</h2>
            <p className="exhibition__room mono-label">{thinker.roomName}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
