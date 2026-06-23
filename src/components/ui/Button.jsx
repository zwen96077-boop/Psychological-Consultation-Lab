import './Button.css'

export default function Button({
  children,
  variant = 'primary',
  showArrow = false,
  className = '',
  ...props
}) {
  return (
    <button
      type="button"
      className={`btn btn--${variant} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {showArrow && <span className="btn__arrow" aria-hidden="true">→</span>}
    </button>
  )
}
