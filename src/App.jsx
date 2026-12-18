import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import HomePage from './pages/HomePage';
import IdeaDetailPage from './pages/IdeaDetailPage';
import IdeaEditPage from './pages/IdeaEditPage';
import IdeaNewPage from './pages/IdeaNewPage';
import IdeasPage from './pages/IdeasPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';

/**
 * 라우팅 표
 *  /               홈(대시보드 요약 + 최근 아이디어)
 *  /ideas          목록 + 검색/카테고리/상태 필터 + 정렬
 *  /ideas/new      새 메뉴 등록 폼
 *  /ideas/:id      상세 보기 + 삭제
 *  /ideas/:id/edit 수정 폼
 *  /login          로그인 / 회원가입 (Supabase Auth)
 *  /profile        보호 라우트 — 로그인 사용자 정보 + 내가 작성한 아이디어
 *  *               NotFound (404)
 */
export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/ideas" element={<IdeasPage />} />
                <Route path="/ideas/new" element={<IdeaNewPage />} />
                <Route path="/ideas/:id" element={<IdeaDetailPage />} />
                <Route path="/ideas/:id/edit" element={<IdeaEditPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
