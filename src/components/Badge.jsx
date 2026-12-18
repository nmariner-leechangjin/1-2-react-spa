/**
 * Badge — variant(색상), size(크기), dot(앞 점 표시) 분기
 */
export default function Badge({ children, variant = 'neutral', size = 'md', dot = false, className = '' }) {
  const classes = ['badge', `badge--${variant}`, `badge--${size}`, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
