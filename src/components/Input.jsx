/**
 * Input — label, error(에러 메시지·빨간 테두리), hint, suffix(단위 표시) 분기
 */
export default function Input({
  id,
  name,
  label,
  error,
  hint,
  required = false,
  suffix,
  className = '',
  ...rest
}) {
  const inputId = id || name;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={inputId}>
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className={`field__control-wrap ${suffix ? 'has-suffix' : ''}`.trim()}>
        <input
          id={inputId}
          name={name}
          className="field__control"
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {suffix && <span className="field__suffix">{suffix}</span>}
      </div>
      {error ? (
        <p className="field__error" id={`${inputId}-error`} role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p className="field__hint" id={`${inputId}-hint`}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
