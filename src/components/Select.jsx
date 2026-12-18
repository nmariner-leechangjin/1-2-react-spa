/**
 * Select — options(문자열 배열 또는 {value,label} 배열), placeholder, error 분기
 */
export default function Select({
  id,
  name,
  label,
  error,
  hint,
  options = [],
  placeholder,
  required = false,
  className = '',
  ...rest
}) {
  const selectId = id || name;
  const describedBy = error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined;

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={selectId}>
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        className="field__control field__control--select"
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const labelText = typeof option === 'string' ? option : option.label;
          return (
            <option key={value} value={value}>
              {labelText}
            </option>
          );
        })}
      </select>
      {error ? (
        <p className="field__error" id={`${selectId}-error`} role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p className="field__hint" id={`${selectId}-hint`}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
