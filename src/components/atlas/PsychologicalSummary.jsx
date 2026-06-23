import './PsychologicalSummary.css'

export default function PsychologicalSummary({ summary }) {
  return (
    <section className="psy-summary">
      <h3 className="psy-summary__title">{summary.title}</h3>
      <p className="psy-summary__body">{summary.body}</p>
      <ul className="psy-summary__highlights">
        {summary.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
