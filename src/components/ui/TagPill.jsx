import './TagPill.css'

export default function TagPill({ children, accent }) {
  return (
    <span className="tag-pill" style={accent ? { '--pill-accent': accent } : undefined}>
      {children}
    </span>
  )
}
