import { useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import IdeaList from '../components/IdeaList';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useIdeas } from '../hooks/useIdeas';
import { formatDateTime } from '../lib/constants';

/**
 * ProfilePage (/profile) — 보호 라우트. 로그인 사용자 정보 + 내가 작성한 아이디어
 */
export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const { ideas, loading, error, refetch } = useIdeas();

  const myIdeas = useMemo(
    () => ideas.filter((idea) => idea.user_id && idea.user_id === user?.id),
    [ideas, user],
  );

  const handleSignOut = useCallback(async () => {
    const { error: signOutError } = await signOut();
    if (signOutError) {
      addToast('로그아웃에 실패했습니다. 다시 시도해 주세요.', 'error');
      return;
    }
    addToast('로그아웃되었습니다.', 'info');
    navigate('/');
  }, [signOut, addToast, navigate]);

  if (!user) return null;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">마이페이지 · 보호 라우트</p>
          <h1 className="page-title">내 프로필</h1>
          <p className="page-lead">로그인한 사용자만 통과할 수 있는 페이지입니다.</p>
        </div>
        <Button variant="secondary" onClick={handleSignOut}>
          로그아웃
        </Button>
      </div>

      <div className="profile-grid">
        <Card title="계정 정보" subtitle="Supabase Auth 사용자">
          <dl className="detail__meta">
            <div>
              <dt>이메일</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>사용자 ID (UUID)</dt>
              <dd className="mono">{user.id}</dd>
            </div>
            <div>
              <dt>가입일</dt>
              <dd>{formatDateTime(user.created_at)}</dd>
            </div>
            <div>
              <dt>마지막 로그인</dt>
              <dd>{formatDateTime(user.last_sign_in_at)}</dd>
            </div>
          </dl>
        </Card>

        <Card title="내 활동 요약" subtitle="로그인 상태에서 등록한 아이디어">
          <p className="profile-summary">
            내가 작성한 아이디어 <strong>{myIdeas.length}개</strong>
          </p>
          <Link to="/ideas/new" className="btn btn--primary btn--md">
            + 새 아이디어 등록
          </Link>
        </Card>
      </div>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">내가 작성한 아이디어</h2>
        </div>
        <IdeaList
          ideas={myIdeas}
          loading={loading}
          error={error}
          onRetry={refetch}
          emptyTitle="아직 작성한 아이디어가 없습니다"
          emptyDescription="로그인한 상태에서 등록한 아이디어가 여기에 모입니다."
          emptyAction={
            <Link to="/ideas/new" className="btn btn--primary btn--md">
              새 아이디어 등록
            </Link>
          }
        />
      </section>
    </div>
  );
}
