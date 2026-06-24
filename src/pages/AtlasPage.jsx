import { useState, useEffect } from 'react'
import { fetchAnalyzeRadarAPI } from '../api/analyzeRadar'
import RadarChart from '../components/atlas/RadarChart'
import PsychologicalSummary from '../components/atlas/PsychologicalSummary'
import TrajectorySection from '../components/atlas/TrajectorySection'
import PatternTracking from '../components/atlas/PatternTracking'
import './AtlasPage.css'


export default function AtlasPage() {
  const [atlasData, setAtlasData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalyzeRadarAPI({ conversations: [] })
      .then(setAtlasData)
      .finally(() => setLoading(false))
  }, [])


  return (
    <div className="atlas page-container">
     
      <header className="atlas__hero">
        <p className="mono-label atlas__label">System Archive</p>
        <h1 className="atlas__title">Subconscious Atlas</h1>
        <p className="atlas__subtitle">
          A persistent psychological map aggregated across all four lenses —
          Jung, Adler, Freud, and Lacan.
        </p>
      </header>

      {loading ? (
        <div className="atlas__loading">
          <span className="atlas__loading-dot" />
          <span className="atlas__loading-dot" />
          <span className="atlas__loading-dot" />
          <p className="mono-label">Mapping patterns…</p>
        </div>
      ) : (
        <div className="atlas__grid">
          <section className="atlas__radar-panel">
            <h2 className="atlas__section-title">Seven-Dimensional Profile</h2>
            <RadarChart data={atlasData.radar} />
          </section>

          <section className="atlas__summary-panel">
            <PsychologicalSummary summary={atlasData.summary} />
          </section>

          <section className="atlas__trajectory-panel">
            <TrajectorySection trajectory={atlasData.trajectory} />
          </section>

          <section className="atlas__patterns-panel">
            <PatternTracking patterns={atlasData.patterns} />
          </section>
        </div>
      )}
    </div>
  )
}
