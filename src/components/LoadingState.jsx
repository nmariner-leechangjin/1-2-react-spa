/**
 * LoadingState — 로딩 스피너. message, size, fullHeight 분기
 */
export default function LoadingState({ message = '불러오는 중...', size = 'md', fullHeight = false }) {
  const classes = ['state', 'state--loading', `state--${size}`, fullHeight ? 'state--full' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p className="state__message">{message}</p>
    </div>
  );
}
