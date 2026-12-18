import { useCallback, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import IdeaForm from '../components/IdeaForm';
import LoadingState from '../components/LoadingState';
import { useToast } from '../context/ToastContext';
import { useIdeaDetail } from '../hooks/useIdeaDetail';
import { toFormValues } from '../hooks/useIdeaForm';
import { updateIdea } from '../lib/ideaService';

/**
 * IdeaEditPage (/ideas/:id/edit) — 기존 아이디어 수정
 */
export default function IdeaEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { idea, loading, error, notFound, refetch } = useIdeaDetail(id);

  const initialValues = useMemo(() => (idea ? toFormValues(idea) : null), [idea]);

  const handleSubmit = useCallback(
    async (values) => {
      await updateIdea(id, values);
      addToast('아이디어가 수정되었습니다.', 'success');
      navigate(`/ideas/${id}`);
    },
    [id, navigate, addToast],
  );

  if (loading) {
    return (
      <div className="page page--narrow">
        <LoadingState message="아이디어를 불러오는 중..." fullHeight />
      </div>
    );
  }

  if (error && !idea && !notFound) {
    return (
      <div className="page page--narrow">
        <ErrorState title="아이디어를 불러오지 못했습니다" message={error} onRetry={refetch} />
        <p className="center-link">
          <Link to="/ideas" className="text-link">
            ← 목록으로 돌아가기
          </Link>
        </p>
      </div>
    );
  }

  if (notFound || !idea) {
    return (
      <div className="page page--narrow">
        <EmptyState
          icon="🔎"
          title="수정할 아이디어를 찾을 수 없습니다"
          description="삭제되었거나 존재하지 않는 아이디어입니다."
          action={
            <Link to="/ideas" className="btn btn--primary btn--md">
              목록으로 돌아가기
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="page page--narrow">
      <div className="page-head">
        <div>
          <p className="eyebrow">아이디어 수정</p>
          <h1 className="page-title">‘{idea.title}’ 수정</h1>
          <p className="page-lead">내용을 고친 뒤 ‘수정 저장’을 눌러 주세요.</p>
        </div>
        <Link to={`/ideas/${idea.id}`} className="btn btn--ghost btn--md">
          ← 상세로
        </Link>
      </div>

      <div className="panel">
        <IdeaForm
          key={idea.id}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitLabel="수정 저장"
          submittingLabel="저장 중..."
          cancelTo={`/ideas/${idea.id}`}
        />
      </div>
    </div>
  );
}
