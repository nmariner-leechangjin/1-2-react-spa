import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/Badge';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useIdeaDetail } from '../hooks/useIdeaDetail';
import {
  STATUS_VARIANTS,
  calculateMarginRate,
  formatDateTime,
  formatMarginAmount,
  formatMarginRate,
  formatPrice,
} from '../lib/constants';

/**
 * IdeaDetailPage (/ideas/:id) — 상세 보기 + 삭제(확인 단계 포함)
 */
export default function IdeaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();
  const { idea, loading, error, notFound, removing, refetch, removeIdea } = useIdeaDetail(id);
  const [confirming, setConfirming] = useState(false);

  const handleDelete = useCallback(async () => {
    const ok = await removeIdea();
    if (ok) {
      addToast('아이디어가 삭제되었습니다.', 'info');
      navigate('/ideas');
    } else {
      addToast('삭제에 실패했습니다. 화면의 오류 메시지를 확인해 주세요.', 'error');
    }
  }, [removeIdea, addToast, navigate]);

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
          title="아이디어를 찾을 수 없습니다"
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

  const marginRate = calculateMarginRate(idea.price, idea.cost);
  const isOwner = Boolean(user && idea.user_id && idea.user_id === user.id);
  const marginTone = marginRate >= 50 ? 'is-good' : marginRate < 20 ? 'is-low' : '';

  return (
    <div className="page page--narrow">
      <div className="detail-top">
        <Link to="/ideas" className="text-link">
          ← 목록으로
        </Link>
      </div>

      {error && (
        <ErrorState title="요청 처리 중 문제가 발생했습니다" message={error} compact />
      )}

      <article className="panel detail">
        <div className="detail__badges">
          <Badge variant="info">{idea.category}</Badge>
          <Badge variant={STATUS_VARIANTS[idea.status] ?? 'neutral'} dot>
            {idea.status}
          </Badge>
          {isOwner && (
            <Badge variant="success" size="sm">
              내가 작성
            </Badge>
          )}
        </div>

        <h1 className="detail__title">{idea.title}</h1>
        <p className="detail__description">{idea.description}</p>

        <dl className="detail__grid">
          <div>
            <dt>예상 판매가</dt>
            <dd>{formatPrice(idea.price)}</dd>
          </div>
          <div>
            <dt>예상 원가</dt>
            <dd>{formatPrice(idea.cost)}</dd>
          </div>
          <div>
            <dt>예상 마진</dt>
            <dd>{formatMarginAmount(idea.price, idea.cost)}</dd>
          </div>
          <div>
            <dt>마진율</dt>
            <dd className={marginTone}>{formatMarginRate(idea.price, idea.cost)}</dd>
          </div>
        </dl>

        <dl className="detail__meta">
          <div>
            <dt>등록일</dt>
            <dd>{formatDateTime(idea.created_at)}</dd>
          </div>
          <div>
            <dt>최종 수정</dt>
            <dd>{formatDateTime(idea.updated_at)}</dd>
          </div>
          <div>
            <dt>작성자</dt>
            <dd>
              {idea.user_id
                ? isOwner
                  ? '나 (로그인 사용자)'
                  : `회원 (${idea.user_id.slice(0, 8)}…)`
                : '비회원(게스트)'}
            </dd>
          </div>
        </dl>

        <div className="detail__actions">
          <Link to={`/ideas/${idea.id}/edit`} className="btn btn--primary btn--md">
            수정
          </Link>
          {!confirming && (
            <Button variant="danger" onClick={() => setConfirming(true)} disabled={removing}>
              삭제
            </Button>
          )}
          <Link to="/ideas" className="btn btn--ghost btn--md">
            목록으로
          </Link>
        </div>

        {confirming && (
          <div className="confirm-box" role="alertdialog" aria-label="삭제 확인">
            <p>정말 이 아이디어를 삭제할까요? 삭제한 내용은 되돌릴 수 없습니다.</p>
            <div className="confirm-box__actions">
              <Button
                variant="danger"
                loading={removing}
                loadingText="삭제 중..."
                onClick={handleDelete}
              >
                삭제 확인
              </Button>
              <Button
                variant="ghost"
                onClick={() => setConfirming(false)}
                disabled={removing}
              >
                취소
              </Button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
