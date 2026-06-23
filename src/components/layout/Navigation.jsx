import { Link } from 'react-router-dom'
import { thinkers } from '../../data/thinkers'
import './Navigation.css'

export default function Navigation() {
  return (
    <header className="nav">
      <div className="nav__inner page-container">
        <Link to="/" className="nav__brand">
          <span className="nav__brand-label mono-label">The Inner Lab</span>
        </Link>

        <nav className="nav__links" aria-label="Main navigation">
          <ul className="nav__thinkers">
            {thinkers.map((thinker) => (
              <li key={thinker.id}>
                <Link to={`/room/${thinker.id}`} className="nav__link">
                  {thinker.shortName}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/atlas" className="nav__atlas">
            Subconscious Atlas
            <span className="nav__atlas-arrow" aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
