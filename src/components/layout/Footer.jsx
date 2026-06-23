import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner page-container">
        <div className="footer__arch" aria-hidden="true">
          <svg viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4 32V16C4 8.268 10.268 2 18 2C25.732 2 32 8.268 32 16V32"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M16 32V20C16 15.582 19.582 12 24 12C28.418 12 32 15.582 32 20V32"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <p className="footer__disclaimer">
          For reflective exploration only. This is not therapy, diagnosis, or crisis support.
        </p>
      </div>
    </footer>
  )
}
