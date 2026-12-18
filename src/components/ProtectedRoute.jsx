import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from './LoadingState';

/**
 * ProtectedRoute — 로그인한 사용자만 통과시키는 보호 라우트 (/profile)
 * - 초기 세션 확인 중이면 로딩 표시
 * - 로그인하지 않았으면 /login으로 보내고, 로그인 후 원래 위치로 돌아오게 state.from을 남긴다.
 */
export default function ProtectedRoute({ children }) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return <LoadingState message="로그인 상태를 확인하는 중..." fullHeight />;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
