import './TrajectorySection.css'

const METRICS = [
  { key: 'selfAwareness', label: 'Self-Awareness', color: 'var(--color-jung)' },
  { key: 'shadowIntegration', label: 'Shadow Integration', color: 'var(--color-freud)' },
  { key: 'futureOrientation', label: 'Future Orientation', color: 'var(--color-adler)' },
]

export default function TrajectorySection({ trajectory }) {
  const maxVal = 100

  return (
    <section className="trajectory">
      <h3 className="trajectory__title">Long-Term Trajectory</h3>
      <p className="trajectory__subtitle">
        Dimension growth across your exploration sessions
      </p>

      <div className="trajectory__chart">
        {trajectory.map((point) => (
          <div key={point.period} className="trajectory__column">
            <div className="trajectory__bars">
              {METRICS.map((metric) => {
                const value = point[metric.key] ?? 0
                const height = (value / maxVal) * 100
                return (
                  <div
                    key={metric.key}
                    className="trajectory__bar"
                    style={{
                      height: `${height}%`,
                      background: metric.color,
                    }}
                    title={`${metric.label}: ${value}`}
                  />
                )
              })}
            </div>
            <span className="trajectory__period mono-label">{point.period}</span>
          </div>
        ))}
      </div>

      <div className="trajectory__legend">
        {METRICS.map((m) => (
          <span key={m.key} className="trajectory__legend-item">
            <span className="trajectory__legend-dot" style={{ background: m.color }} />
            {m.label}
          </span>
        ))}
      </div>
    </section>
  )
}
