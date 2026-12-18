/**
 * Textarea — label, error, hint, maxLength(글자 수 카운터 표시) 분기
 */
export default function Textarea({
  id,
  name,
  label,
  error,
  hint,
  required = false,
  maxLength,
  rows = 5,
  value,
  className = '',
  ...rest
}) {
  const textareaId = id || name;
  const describedBy = error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined;
  const length = typeof value === 'string' ? value.length : 0;

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={textareaId}>
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        name={name}
        className="field__control field__control--textarea"
        rows={rows}
        required={required}
        maxLength={maxLength}
        value={value}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      <div className="field__meta">
        {error ? (
          <p className="field__error" id={`${textareaId}-error`} role="alert">
            {error}
          </p>
        ) : (
          hint && (
            <p className="field__hint" id={`${textareaId}-hint`}>
              {hint}
            </p>
          )
        )}
        {maxLength && (
          <span className="field__counter">
            {length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
