import { radarDimensions } from '../../data/atlasMock'
import './RadarChart.css'

const SIZE = 360
const CENTER = SIZE / 2
const MAX_RADIUS = 130
const LEVELS = 5

function polarToCartesian(angle, radius) {
  const rad = ((angle - 90) * Math.PI) / 180
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  }
}

function buildPolygonPoints(data, maxValue = 100) {
  const count = radarDimensions.length
  const angleStep = 360 / count

  return radarDimensions
    .map((dim, i) => {
      const value = data[dim.key] ?? 0
      const radius = (value / maxValue) * MAX_RADIUS
      const { x, y } = polarToCartesian(i * angleStep, radius)
      return `${x},${y}`
    })
    .join(' ')
}

export default function RadarChart({ data }) {
  const count = radarDimensions.length
  const angleStep = 360 / count

  const gridLevels = Array.from({ length: LEVELS }, (_, i) => {
    const radius = ((i + 1) / LEVELS) * MAX_RADIUS
    const points = Array.from({ length: count }, (_, j) => {
      const { x, y } = polarToCartesian(j * angleStep, radius)
      return `${x},${y}`
    }).join(' ')
    return points
  })

  const axisLines = radarDimensions.map((_, i) => {
    const { x, y } = polarToCartesian(i * angleStep, MAX_RADIUS)
    return { x, y }
  })

  const dataPoints = buildPolygonPoints(data)

  return (
    <div className="radar-chart">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="radar-chart__svg"
        role="img"
        aria-label="Seven-dimensional psychological radar chart"
      >
        {/* Grid */}
        {gridLevels.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="var(--color-divider)"
            strokeWidth="1"
          />
        ))}

        {/* Axes */}
        {axisLines.map((point, i) => (
          <line
            key={i}
            x1={CENTER}
            y1={CENTER}
            x2={point.x}
            y2={point.y}
            stroke="var(--color-divider)"
            strokeWidth="1"
          />
        ))}

        {/* Data polygon */}
        <polygon
          points={dataPoints}
          fill="rgba(90, 122, 110, 0.15)"
          stroke="var(--color-jung)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {radarDimensions.map((dim, i) => {
          const value = data[dim.key] ?? 0
          const radius = (value / 100) * MAX_RADIUS
          const { x, y } = polarToCartesian(i * angleStep, radius)
          return (
            <circle
              key={dim.key}
              cx={x}
              cy={y}
              r="4"
              fill="var(--color-jung)"
              stroke="var(--color-white)"
              strokeWidth="2"
            />
          )
        })}

        {/* Labels */}
        {radarDimensions.map((dim, i) => {
          const { x, y } = polarToCartesian(i * angleStep, MAX_RADIUS + 28)
          return (
            <text
              key={dim.key}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="radar-chart__label"
            >
              {dim.label}
            </text>
          )
        })}
      </svg>

      <div className="radar-chart__legend">
        {radarDimensions.map((dim) => (
          <div key={dim.key} className="radar-chart__legend-item">
            <span className="radar-chart__legend-value">{data[dim.key]}</span>
            <span className="radar-chart__legend-label">{dim.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
