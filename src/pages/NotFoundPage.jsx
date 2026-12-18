import { Link } from 'react-router-dom';

/**
 * NotFoundPage (*) — 404 페이지
 */
export default function NotFoundPage() {
  return (
    <div className="page page--narrow">
      <div className="not-found">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="page-title">페이지를 찾을 수 없습니다</h1>
        <p className="page-lead">주소가 잘못되었거나 페이지가 이동되었을 수 있습니다.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary btn--md">
            홈으로 돌아가기
          </Link>
          <Link to="/ideas" className="btn btn--secondary btn--md">
            아이디어 목록 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
