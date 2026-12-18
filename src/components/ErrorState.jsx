import Button from './Button';

/**
 * ErrorState — 요청 실패 표시. title, message, onRetry(있으면 다시 시도 버튼), compact 분기
 */
export default function ErrorState({
  title = '문제가 발생했습니다',
  message = '잠시 후 다시 시도해 주세요.',
  onRetry,
  retryLabel = '다시 시도',
  compact = false,
}) {
  return (
    <div className={`state state--error ${compact ? 'state--compact' : ''}`.trim()} role="alert">
      <span className="state__icon" aria-hidden="true">
        ⚠️
      </span>
      <div className="state__body">
        <h3 className="state__title">{title}</h3>
        {message && <p className="state__description">{message}</p>}
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
