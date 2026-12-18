import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import Button from './Button';
import ToastContainer from './ToastContainer';

function navClass({ isActive }) {
  return `nav__link${isActive ? ' is-active' : ''}`;
}

/**
 * Layout — 모든 페이지에 공통으로 쓰는 헤더(네비게이션·테마 토글·로그인 상태)와 본문(Outlet)
 */
export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      addToast('로그아웃에 실패했습니다. 다시 시도해 주세요.', 'error');
      return;
    }
    addToast('로그아웃되었습니다.', 'info');
    navigate('/');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="brand">
            <span className="brand__mark" aria-hidden="true">
              🍽️
            </span>
            <span>메뉴 아이디어 노트</span>
          </Link>

          <nav className="nav" aria-label="주요 메뉴">
            <NavLink to="/" end className={navClass}>
              홈
            </NavLink>
            <NavLink to="/ideas" end className={navClass}>
              아이디어
            </NavLink>
            <NavLink to="/ideas/new" className={navClass}>
              새 아이디어
            </NavLink>
          </nav>

          <div className="app-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
              title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {user ? (
              <>
                <NavLink to="/profile" className="nav__profile">
                  마이페이지
                </NavLink>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  로그아웃
                </Button>
              </>
            ) : (
              <Link to="/login" className="btn btn--secondary btn--sm">
                로그인
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>🍽️ 메뉴 아이디어 노트 — 소매·외식 메뉴 아이디어를 기록하고 마진율을 미리 계산해 보는 노트</p>
      </footer>

      <ToastContainer />
    </div>
  );
}
