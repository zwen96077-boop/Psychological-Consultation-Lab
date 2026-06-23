import './PatternTracking.css'

export default function PatternTracking({ patterns }) {
  return (
    <section className="patterns">
      <h3 className="patterns__title">Historical Pattern Tracking</h3>
      <p className="patterns__subtitle">
        Recurring themes identified across all four lenses
      </p>

      <div className="patterns__list">
        {patterns.map((pattern) => (
          <article key={pattern.id} className="patterns__item">
            <div className="patterns__meta">
              <span className="patterns__lens mono-label">{pattern.lens}</span>
              <time className="patterns__date">{pattern.date}</time>
            </div>
            <h4 className="patterns__theme">{pattern.theme}</h4>
            <p className="patterns__insight">{pattern.insight}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
