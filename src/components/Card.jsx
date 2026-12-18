/**
 * Card — title/subtitle 헤더, footer, interactive(호버 강조) 분기
 */
export default function Card({
  children,
  title,
  subtitle,
  footer,
  interactive = false,
  as: Tag = 'div',
  className = '',
  ...rest
}) {
  const classes = ['card', interactive ? 'card--interactive' : '', className].filter(Boolean).join(' ');
  const hasHeader = Boolean(title || subtitle);

  return (
    <Tag className={classes} {...rest}>
      {hasHeader && (
        <div className="card__header">
          {title && <h3 className="card__title">{title}</h3>}
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </Tag>
  );
}
