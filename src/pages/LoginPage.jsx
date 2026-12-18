import { useCallback, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const INITIAL_FORM = { email: '', password: '', passwordConfirm: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * LoginPage (/login) — Supabase Auth 로그인 / 회원가입
 */
export default function LoginPage() {
  const { user, initializing, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();

  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from || '/profile';

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    setSubmitError('');
  }, []);

  const switchMode = useCallback((nextMode) => {
    setMode(nextMode);
    setErrors({});
    setSubmitError('');
    setNotice('');
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');
    setNotice('');

    const email = form.email.trim();
    const nextErrors = {};

    if (!email) nextErrors.email = '이메일을 입력해 주세요.';
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = '올바른 이메일 형식이 아닙니다.';

    if (!form.password) nextErrors.password = '비밀번호를 입력해 주세요.';
    else if (form.password.length < 6) nextErrors.password = '비밀번호는 6자 이상이어야 합니다.';

    if (mode === 'signup' && form.password !== form.passwordConfirm) {
      nextErrors.passwordConfirm = '비밀번호 확인이 일치하지 않습니다.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError('입력값을 확인해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        const { error } = await signIn(email, form.password);
        if (error) {
          setSubmitError(`로그인에 실패했습니다: ${error.message}`);
          return;
        }
        addToast('로그인되었습니다.', 'success');
        navigate(from, { replace: true });
      } else {
        const { data, error } = await signUp(email, form.password);
        if (error) {
          setSubmitError(`회원가입에 실패했습니다: ${error.message}`);
          return;
        }
        if (data?.session) {
          addToast('회원가입이 완료되어 로그인되었습니다.', 'success');
          navigate(from, { replace: true });
        } else {
          setNotice('가입 확인 메일을 보냈습니다. 메일함에서 인증 링크를 누른 뒤 로그인해 주세요.');
          setMode('signin');
        }
      }
    } catch (err) {
      setSubmitError(err?.message ?? '요청 중 알 수 없는 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!initializing && user) {
    return <Navigate to={from} replace />;
  }

  return (
    <div className="page page--narrow">
      <div className="auth-card panel">
        <p className="eyebrow">Supabase Auth</p>
        <h1 className="page-title">{mode === 'signin' ? '로그인' : '회원가입'}</h1>
        <p className="page-lead">
          로그인하면 /profile(보호 라우트)에서 내가 작성한 아이디어를 모아 볼 수 있습니다.
        </p>

        <div className="auth-tabs" role="tablist" aria-label="로그인 또는 회원가입">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={`auth-tabs__tab ${mode === 'signin' ? 'is-active' : ''}`}
            onClick={() => switchMode('signin')}
          >
            로그인
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-tabs__tab ${mode === 'signup' ? 'is-active' : ''}`}
            onClick={() => switchMode('signup')}
          >
            회원가입
          </button>
        </div>

        {submitError && (
          <div className="form-banner form-banner--error" role="alert">
            {submitError}
          </div>
        )}
        {notice && <div className="form-banner form-banner--info">{notice}</div>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Input
            id="auth-email"
            name="email"
            type="email"
            label="이메일"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
            disabled={submitting}
          />
          <Input
            id="auth-password"
            name="password"
            type="password"
            label="비밀번호"
            placeholder="6자 이상"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            required
            disabled={submitting}
          />
          {mode === 'signup' && (
            <Input
              id="auth-password-confirm"
              name="passwordConfirm"
              type="password"
              label="비밀번호 확인"
              placeholder="비밀번호를 한 번 더 입력"
              value={form.passwordConfirm}
              onChange={handleChange}
              error={errors.passwordConfirm}
              autoComplete="new-password"
              required
              disabled={submitting}
            />
          )}

          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={submitting}
            loadingText={mode === 'signin' ? '로그인 중...' : '가입 중...'}
          >
            {mode === 'signin' ? '로그인' : '회원가입'}
          </Button>
        </form>

        <div className="auth-info">
          <p>
            로그인 없이도 아이디어 조회·등록·수정·삭제는 모두 가능합니다.{' '}
            <Link to="/ideas" className="text-link">
              아이디어 목록 보기 →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
