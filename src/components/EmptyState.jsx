/**
 * EmptyState — 빈 목록 안내. icon, title, description, action(버튼/링크 노드) 분기
 */
export default function EmptyState({
  icon = '🍽️',
  title = '아직 아이디어가 없습니다',
  description = '첫 번째 메뉴 아이디어를 등록해 보세요.',
  action,
}) {
  return (
    <div className="state state--empty">
      <span className="state__icon state__icon--empty" aria-hidden="true">
        {icon}
      </span>
      <h3 className="state__title">{title}</h3>
      {description && <p className="state__description">{description}</p>}
      {action && <div className="state__action">{action}</div>}
    </div>
  );
}
