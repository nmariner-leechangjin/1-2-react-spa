import { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import IdeaForm from '../components/IdeaForm';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { createIdea } from '../lib/ideaService';

/**
 * IdeaNewPage (/ideas/new) — 새 아이디어 등록
 */
export default function IdeaNewPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const handleSubmit = useCallback(
    async (values) => {
      const created = await createIdea(values, user?.id ?? null);
      addToast('새 아이디어가 등록되었습니다.', 'success');
      navigate(`/ideas/${created.id}`);
    },
    [user, addToast, navigate],
  );

  return (
    <div className="page page--narrow">
      <div className="page-head">
        <div>
          <p className="eyebrow">새 아이디어</p>
          <h1 className="page-title">새 메뉴 아이디어 등록</h1>
          <p className="page-lead">
            메뉴명과 예상 판매가·원가를 적으면 마진율을 자동으로 계산해 줍니다.
          </p>
        </div>
        <Link to="/ideas" className="btn btn--ghost btn--md">
          ← 목록으로
        </Link>
      </div>

      <div className="panel">
        <IdeaForm
          onSubmit={handleSubmit}
          submitLabel="아이디어 등록"
          submittingLabel="등록 중..."
          cancelTo="/ideas"
        />
      </div>

      <p className="hint-line">
        {user
          ? `로그인 계정(${user.email})의 '내가 작성한 아이디어'에 자동으로 연결됩니다.`
          : '로그인하지 않아도 등록할 수 있으며, 로그인 상태로 등록하면 /profile의 내 목록에 모입니다.'}
      </p>
    </div>
  );
}
