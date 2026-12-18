import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import IdeaCard from './IdeaCard';
import LoadingState from './LoadingState';

/**
 * IdeaList — 목록의 로딩 / 에러 / 빈 상태 / 정상 목록을 한 곳에서 분기
 */
export default function IdeaList({
  ideas = [],
  loading = false,
  error = null,
  onRetry,
  emptyIcon,
  emptyTitle = '아직 아이디어가 없습니다',
  emptyDescription = '첫 번째 메뉴 아이디어를 등록해 보세요.',
  emptyAction,
}) {
  if (loading) {
    return <LoadingState message="아이디어를 불러오는 중..." size="md" />;
  }

  if (error) {
    return (
      <ErrorState
        title="아이디어를 불러오지 못했습니다"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  if (!ideas.length) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <ul className="idea-list">
      {ideas.map((idea) => (
        <li key={idea.id} className="idea-list__item">
          <IdeaCard idea={idea} />
        </li>
      ))}
    </ul>
  );
}
