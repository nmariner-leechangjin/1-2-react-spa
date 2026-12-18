# 🍽️ 메뉴 아이디어 노트 (Menu Idea Note)

코디세이(Codyssey) React SPA 미션 — 소매·외식 매장 운영자가 떠오르는 **메뉴 아이디어를 기록**하고, 예상 판매가·원가로 **마진율**을 계산해 보는 웹 앱입니다.
Vite + React로 만든 SPA이며, 데이터 저장·인증은 **Supabase**(Postgres + Auth)를 사용하고 **Vercel**에 배포합니다.

- 배포 URL: <https://1-2-react-spa.vercel.app>
- 저장소: <https://github.com/nmariner-leechangjin/1-2-react-spa>
- Supabase 프로젝트: `menu-idea-note` (ref `awwrysdacqdnfncejyta`, Northeast Asia (Seoul) / `ap-northeast-2`)

---

## 1. 주요 기능

| 기능 | 설명 |
| --- | --- |
| 대시보드(`/`) | 전체 아이디어 수, 상태별(구상중·테스트중·출시확정·보류) 개수, 평균 마진율, 카테고리 수, 최근 아이디어 4건 |
| 아이디어 목록(`/ideas`) | 카드 그리드 + 검색어 / 카테고리 / 상태 필터 + 정렬(최신순·마진율순·판매가순) |
| 아이디어 등록(`/ideas/new`) | controlled form, 필수값·숫자 검증, 제출 중 로딩, 실패 시 에러 표시 |
| 아이디어 상세(`/ideas/:id`) | 전체 내용 + 예상 마진/마진율 + 삭제(2단계 확인) |
| 아이디어 수정(`/ideas/:id/edit`) | 기존 값으로 폼 초기화 후 수정 저장 |
| 로그인 / 회원가입(`/login`) | Supabase Auth 이메일+비밀번호 로그인·가입 (보너스) |
| 마이페이지(`/profile`) | **보호 라우트** — 로그인 사용자 정보와 내가 작성한 아이디어 (보너스) |
| 404(`*`) | NotFound 페이지 |

### 보너스 과제 3종

1. **전역 상태 (Context)**
   - `ThemeContext` — 라이트/다크 테마 토글 (`<html data-theme>` + `localStorage` 유지)
   - `ToastContext` — 전역 토스트 알림 (`addToast(message, type)`, 3.2초 자동 닫힘)
   - `AuthContext` — Supabase Auth 세션(로그인 사용자) 전역 공유
2. **성능 최적화**
   - `useMemo` — 홈 통계 계산, 목록 검색·필터·정렬 결과, 예상 마진 미리보기
   - `useCallback` — 이벤트 핸들러·데이터 로딩 함수의 안정적인 참조 유지
   - `React.memo` — `IdeaCard` 컴포넌트(목록 카드) 메모이제이션
3. **인증 (Supabase Auth)**
   - 이메일/비밀번호 회원가입·로그인·로그아웃
   - `ProtectedRoute`로 `/profile` 보호 (비로그인 시 `/login`으로 이동, 로그인 후 원래 경로 복귀)

---

## 2. 기술 스택

- **React 19** + **Vite 8** (`@vitejs/plugin-react`)
- **react-router-dom v7** — SPA 라우팅 (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `NavLink`, `Navigate`)
- **@supabase/supabase-js v2** — Postgres 데이터 API(REST) + Auth
- **oxlint** — 린트
- **CSS**: 컴포넌트별 클래스 + CSS 변수 기반 테마 (`src/index.css`)
- **배포**: Vercel (SPA rewrite: `vercel.json`)

---

## 3. 폴더 구조

```
menu-idea-note/
├── .env.example              # 환경 변수 예시 (실제 값은 .env — gitignore 대상)
├── vercel.json               # Vercel SPA rewrite 설정
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # 앱 진입점 (createRoot)
    ├── App.jsx               # Provider + 라우팅 표
    ├── index.css             # 전역 스타일 + 테마 CSS 변수
    ├── lib/                  # 외부 연동·순수 함수
    │   ├── supabase.js       # Supabase 클라이언트 (환경변수 검사 포함)
    │   ├── ideaService.js    # menu_ideas CRUD API 함수
    │   └── constants.js      # 카테고리/상태 상수, 가격·마진율 포맷 함수
    ├── context/              # 전역 상태 (보너스 1)
    │   ├── ThemeContext.jsx
    │   ├── ToastContext.jsx
    │   └── AuthContext.jsx
    ├── hooks/                # 커스텀 훅 (데이터·폼 상태)
    │   ├── useIdeas.js       # 목록 조회 + loading/error/refetch
    │   ├── useIdeaDetail.js  # 상세 조회 + 삭제(removing) + notFound
    │   └── useIdeaForm.js    # controlled 폼 상태 + validateIdeaForm
    ├── components/           # 재사용 UI 컴포넌트 (16개)
    │   ├── Layout.jsx        # 공통 헤더/네비/테마 토글/로그인 상태 + Outlet
    │   ├── ProtectedRoute.jsx
    │   ├── Button.jsx        # variant·size·loading·fullWidth
    │   ├── Input.jsx         # label·error·hint·suffix
    │   ├── Textarea.jsx      # label·error·maxLength 카운터
    │   ├── Select.jsx        # label·error·options·placeholder
    │   ├── Card.jsx          # title·subtitle·footer·interactive
    │   ├── Badge.jsx         # variant·size·dot
    │   ├── StatCard.jsx      # tone(success/info/warning)·icon
    │   ├── LoadingState.jsx  # message·size·fullHeight
    │   ├── ErrorState.jsx    # title·message·onRetry·compact
    │   ├── EmptyState.jsx    # icon·title·description·action
    │   ├── IdeaCard.jsx      # React.memo 목록 카드
    │   ├── IdeaList.jsx      # 로딩/에러/빈 상태/목록 분기
    │   ├── IdeaForm.jsx      # 등록·수정 공용 폼 (검증·제출 상태)
    │   └── ToastContainer.jsx
    └── pages/                # 라우트 페이지 (8개)
        ├── HomePage.jsx
        ├── IdeasPage.jsx
        ├── IdeaNewPage.jsx
        ├── IdeaDetailPage.jsx
        ├── IdeaEditPage.jsx
        ├── LoginPage.jsx
        ├── ProfilePage.jsx
        └── NotFoundPage.jsx
```

---

## 4. 로컬 설치 / 실행

### 4-1. 사전 준비

- Node.js 20 이상 (권장: LTS 22+), npm
- Supabase 프로젝트 (아래 5번의 테이블 생성 SQL 실행)

### 4-2. 설치 및 실행

```bash
# 1) 의존성 설치
npm install

# 2) 환경 변수 설정 — .env.example을 복사해 .env를 만들고 값을 채운다
cp .env.example .env
#   VITE_SUPABASE_URL=https://<project-ref>.supabase.co
#   VITE_SUPABASE_ANON_KEY=<Supabase Dashboard → Project Settings → API Keys의 anon key>

# 3) 개발 서버 실행 (기본 http://localhost:5173)
npm run dev

# 4) 프로덕션 빌드 + 미리보기
npm run build
npm run preview
```

> ⚠️ `.env`에는 Supabase URL과 anon key가 들어갑니다. `.gitignore`에 `.env`가 포함되어 있어 커밋되지 않습니다. `.env.example`만 저장소에 올리세요.
> (anon key는 브라우저에 노출되도록 설계된 공개 키이며, 실제 데이터 보호는 RLS 정책으로 합니다.)

---

## 5. Supabase 세팅

### 5-1. `menu_ideas` 테이블

| 컬럼 | 타입 | 제약 |
| --- | --- | --- |
| `id` | uuid | PK, default `gen_random_uuid()` |
| `title` | text | not null — 메뉴명 |
| `category` | text | not null — 분식, 식사/덮밥, 음료/카페, 디저트, 사이드 |
| `price` | integer | not null, default 0 — 예상 판매가(원) |
| `cost` | integer | not null, default 0 — 예상 원가(원) |
| `status` | text | not null, default `'구상중'` — 구상중, 테스트중, 출시확정, 보류 |
| `description` | text | not null — 설명·레시피·메모 |
| `user_id` | uuid | nullable — Auth 사용자 ID (로그인 상태로 등록 시 기록) |
| `created_at` | timestamptz | not null, default `now()` |
| `updated_at` | timestamptz | not null, default `now()` (수정 시 트리거로 자동 갱신) |

### 5-2. RLS 정책

과제 채점자가 별도 로그인 없이 목록/상세 조회·등록·수정·삭제를 테스트할 수 있도록, `menu_ideas`는 **RLS 활성화 + anon/authenticated 모두 CRUD 허용** 정책을 사용합니다.
(로그인 기능은 보너스이며, 로그인 상태로 등록하면 `user_id`가 기록되어 `/profile`의 ‘내가 작성한 아이디어’에 모입니다.)

### 5-3. 실행한 SQL (SQL Editor에 붙여넣어 실행)

```sql
create table if not exists public.menu_ideas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  price integer not null default 0,
  cost integer not null default 0,
  status text not null default '구상중',
  description text not null,
  user_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.menu_ideas enable row level security;

create policy "menu_ideas_select_all" on public.menu_ideas for select using (true);
create policy "menu_ideas_insert_all" on public.menu_ideas for insert with check (true);
create policy "menu_ideas_update_all" on public.menu_ideas for update using (true) with check (true);
create policy "menu_ideas_delete_all" on public.menu_ideas for delete using (true);

grant select, insert, update, delete on public.menu_ideas to anon, authenticated;

create or replace function public.set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger menu_ideas_set_updated_at before update on public.menu_ideas
for each row execute function public.set_updated_at();
```

샘플 데이터 4건(치킨 오븐 스파게티 · 직화 제육 덮밥 · 컵어묵탕 · 딸기 머랭롤)이 들어가 있습니다.

### 5-4. Auth 설정

- Authentication → Sign In / Providers → **Confirm email 끄기** (회원가입 즉시 로그인되어 시연·채점이 막히지 않도록)
- Email provider 활성화 상태 유지

---

## 6. 과제 목표 정리

### 6-1. 폴더 분리 이유와 컴포넌트 분리 기준

| 폴더 | 역할 | 이렇게 나눈 이유 |
| --- | --- | --- |
| `pages/` | 라우트 단위 화면 8개 | URL과 1:1로 대응시켜 "어떤 주소가 어떤 화면인가"를 폴더만 보고 알 수 있고, 데이터 훅 호출·`useParams`·`useNavigate` 같은 라우팅 처리를 한 곳에 모은다 |
| `components/` | 재사용 UI 16개 | 여러 페이지에서 같은 모양·동작을 쓰므로 한 번 만들고 props로만 분기해 중복과 불일치를 줄인다 |
| `hooks/` | 데이터·폼 상태 로직 3개 | 화면과 무관한 상태 전이(로딩/에러/재요청, 검증)를 분리해 여러 화면에서 재사용하고 페이지 컴포넌트는 레이아웃 조립에 집중시킨다 |
| `context/` | 전역 상태 3개 | 테마·토스트·로그인 사용자처럼 멀리 떨어진 컴포넌트가 함께 쓰는 값은 Provider로 감싸 props drilling 없이 공유한다 |
| `lib/` | 외부 연동·순수 함수 | Supabase 호출(`ideaService.js`), 클라이언트 초기화(`supabase.js`), 상수·포맷·마진 계산(`constants.js`)을 UI에서 격리해 DB가 바뀌어도 화면 코드는 그대로 둔다 |

- **페이지(`pages/`)**: 라우트 단위. 데이터 훅을 호출하고 레이아웃을 조립하며, URL 파라미터(`useParams`)나 내비게이션(`useNavigate`)을 다룬다.
- **기능 컴포넌트(`components/`)**: 여러 화면에서 재사용되거나 한 가지 책임만 갖는 UI(폼, 목록, 카드, 상태 표시). 도메인 로직은 훅·서비스로, 표현은 props로 분리한다.
- **훅(`hooks/`)**: 데이터 요청과 로딩/에러/빈 상태, 폼 상태/검증처럼 재사용되는 상태 로직.
- **서비스(`lib/`)**: Supabase 호출(CRUD)과 순수 헬퍼(마진율 계산, 포맷)만 둔다. 컴포넌트는 `supabase`를 직접 모른다.

#### 재사용 컴포넌트 16개 목록 (전부 1개 이상 prop으로 동작·표시 분기)

| 컴포넌트 | 주요 props | 분할 기준(책임) |
| --- | --- | --- |
| `Layout` | (없음, `<Outlet />` 렌더) | 모든 페이지 공통 헤더·네비(`NavLink`)·테마 토글·로그인 상태·푸터·토스트 영역 |
| `ProtectedRoute` | `children` | 인증 게이트 — 세션 확인 중이면 로딩, 비로그인이면 `/login`으로 `Navigate` |
| `Button` | `variant`, `size`, `loading`, `loadingText`, `disabled`, `fullWidth` | 버튼 모양·로딩 스피너·비활성 분기 |
| `Input` | `label`, `error`, `hint`, `suffix`, `required`, `maxLength` | 한 줄 입력 + 필드 에러(`aria-invalid`, `aria-describedby`)·단위 접미사 |
| `Textarea` | `label`, `error`, `hint`, `maxLength`, `rows`, `value` | 여러 줄 입력 + 글자 수 카운터(`length/maxLength`) |
| `Select` | `label`, `error`, `hint`, `options`, `placeholder` | 드롭다운 — 문자열 배열·`{value,label}` 배열 모두 지원 |
| `Card` | `title`, `subtitle`, `footer`, `interactive`, `as` | 카드 컨테이너(헤더/본문/푸터, 호버 강조) |
| `Badge` | `variant`, `size`, `dot` | 카테고리·상태 배지 |
| `StatCard` | `label`, `value`, `hint`, `icon`, `tone` | 홈 대시보드 지표 카드(성공/정보/경고 톤) |
| `LoadingState` | `message`, `size`, `fullHeight` | 로딩 스피너(`role="status"`) |
| `ErrorState` | `title`, `message`, `onRetry`, `retryLabel`, `compact` | 에러 안내(`role="alert"`) + `다시 시도` 버튼(있을 때만) |
| `EmptyState` | `icon`, `title`, `description`, `action` | 빈 상태 안내 + 다음 행동 버튼/링크 |
| `IdeaCard` | `idea` | 목록 카드 한 장 (`React.memo`로 메모이제이션) |
| `IdeaList` | `ideas`, `loading`, `error`, `onRetry`, `emptyIcon`·`emptyTitle`·`emptyDescription`·`emptyAction` | 로딩 → 에러 → 빈 상태 → 목록 4갈래 분기 |
| `IdeaForm` | `initialValues`, `onSubmit`, `submitLabel`, `submittingLabel`, `cancelTo`, `cancelLabel` | 등록(`/ideas/new`)·수정(`/ideas/:id/edit`) 공용 controlled 폼 |
| `ToastContainer` | (없음 — `useToast()` 소비) | 전역 토스트 목록 렌더링·닫기 버튼 |

### 6-2. props vs state

| 구분 | props | state |
| --- | --- | --- |
| 정의 | 부모가 자식에게 내려 주는 읽기 전용 값·콜백 | 컴포넌트(또는 훅·Context)가 스스로 만들고 setter로 바꾸는 값 |
| 소유·변경 | 부모가 소유. 자식은 직접 바꿀 수 없고 부모가 넘긴 콜백으로 변경을 요청 | 그 컴포넌트가 소유(여러 곳에서 쓰면 가장 가까운 공통 부모나 Context). setter 호출 → 리렌더 |
| 이 앱의 예 | `IdeaCard`의 `idea`, `Button`의 `variant`·`loading`, `Input`의 `error`·`hint`, `IdeaList`의 `loading`·`error`·`onRetry` | 입력값 `values`·필드 에러 `errors`(`useIdeaForm`), 필터 `filters`(`IdeasPage`), `ideas`·`loading`·`error`(`useIdeas`), 테마·토스트·로그인 사용자(Context) |

- **원칙**: 한 곳에서만 쓰는 값은 그 컴포넌트의 state, 여러 곳에서 쓰는 값은 가장 가까운 공통 부모의 state나 Context, 서버 데이터는 훅이 소유한다. 파생 값(필터 결과, 통계, 마진 미리보기)은 별도 state로 두지 않고 `useMemo`로 계산한다.

### 6-3. `useEffect` 실행 시점과 의존성 배열

`useEffect`는 **렌더가 커밋되어 화면에 반영된 뒤** 비동기로 실행된다. 두 번째 인자인 **의존성 배열**의 값을 이전 렌더와 `Object.is`로 비교해, 하나라도 바뀌면 (1) 이전 effect의 cleanup 함수를 먼저 실행하고 (2) 새 effect를 실행한다. 배열을 생략하면 매 렌더마다, 빈 배열 `[]`이면 마운트 때 한 번 실행하고 언마운트 때 cleanup을 실행한다. (React 19 `<StrictMode>` 개발 모드에서는 cleanup 검증을 위해 마운트 effect를 한 번 더 실행한다 — `src/main.jsx:6-9`.)

| 목적 | 코드 위치 | 형태 | 실행 시점과 이유 |
| --- | --- | --- | --- |
| 마운트 시 목록 1회 조회 | `src/hooks/useIdeas.js:34-36` | `useEffect(() => { load(); }, [load])` — `load`는 `useCallback(…, [])`(`L14-32`) | `load`의 참조가 안정적이라 실질적으로 마운트 1회 실행. `load`가 바뀌면 자동으로 다시 조회 |
| `id` 변경 시 상세 재조회 | `src/hooks/useIdeaDetail.js:43-45` | `useEffect(() => { load(); }, [load])`, `load = useCallback(…, [id])`(`L15-41`) | `/ideas/A` → `/ideas/B`처럼 `id`가 바뀌면 `load` 참조가 바뀌어 새로 요청. 의존성 `[id]`가 빠지면 다른 아이디로 이동해도 이전 데이터가 남는다 |
| 테마 변경 시 DOM·저장소 동기화 | `src/context/ThemeContext.jsx:22-29` | `useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem(STORAGE_KEY, theme); }, [theme])` | `theme`이 바뀔 때만 `<html data-theme>`(`L23`)와 `localStorage`(`L25`)를 갱신. 렌더 중 DOM을 건드리지 않고 부수 효과를 effect로 분리 |
| Auth 구독 등록·해제 | `src/context/AuthContext.jsx:11-34` | `useEffect(() => { … onAuthStateChange(…); return () => { active = false; subscription.unsubscribe(); }; }, [])` | 마운트 때 한 번만 세션 조회 + 구독 등록, cleanup(`L30-33`)에서 구독 해제와 `active=false`로 언마운트 후 `setState` 방지 |

- 요청 경합은 `requestId` ref(`useIdeas.js:12,15-16,23-30`, `useIdeaDetail.js:13,18-19,27,35-39`)로 막아, 먼저 보낸 요청의 응답이 늦게 와도 최신 상태를 덮어쓰지 않는다.

### 6-4. 비동기 상태 UI

모든 데이터 요청은 **로딩 → 성공 / 에러 / 빈 상태** 4가지 UI를 가진다.

| 상태 | 컴포넌트 | 사용처 |
| --- | --- | --- |
| 로딩 | `LoadingState` (스피너 + 메시지) | 목록·상세·보호 라우트 세션 확인 |
| 에러 | `ErrorState` (메시지 + `다시 시도` 버튼) | 목록/상세 조회 실패, 삭제 실패 |
| 빈 상태 | `EmptyState` (안내 + 다음 행동 버튼) | 데이터 0건, 검색 결과 0건, 없는 id |
| 성공 | `IdeaList` / 본문 | — |

또한 제출 중에는 버튼이 `loading` 스피너와 함께 비활성화되고 모든 입력이 `disabled` 처리되며, 요청 실패 시 상단 배너·필드별 에러 메시지로 표시한다.

### 6-5. 이벤트 → 상태 → 렌더링 흐름

```
사용자 이벤트 (onChange / onClick / onSubmit)
   → 핸들러가 상태 변경 (setValues / setFilters / setSubmitting …)
      → React가 상태 변경을 감지해 영향받는 컴포넌트만 다시 렌더링
         → UI(값·에러 메시지·로딩 스피너·목록)가 갱신
```

- 폼: `onChange` → `handleChange` → `setValues` / 에러 초기화 → 입력값·마진 미리보기 재렌더링
- 제출: `onSubmit` → `validate()`로 필드 에러 state 설정 → 통과 시 `setSubmitting(true)` → 서비스 호출 → 성공 시 `navigate`/토스트, 실패 시 `setSubmitError`
- 필터: `setFilters` → `useMemo`가 필터·정렬 결과 재계산 → `IdeaList` 갱신
- 테마 토글: `toggleTheme()` → Context 값 변경 → `<html data-theme>` 변경으로 CSS 변수 전체 전환

### 6-6. 커스텀 훅 예시와 분리 이유

대표 예시 — `src/hooks/useIdeas.js` (목록 조회 + 로딩/에러 + 재요청):

```jsx
export function useIdeas() {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    requestId.current += 1;
    const currentRequest = requestId.current;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchIdeas();
      if (requestId.current === currentRequest) setIdeas(data);
    } catch (err) {
      if (requestId.current === currentRequest) {
        setError(err?.message ?? '아이디어 목록을 불러오지 못했습니다.');
        setIdeas([]);
      }
    } finally {
      if (requestId.current === currentRequest) setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { ideas, loading, error, refetch: load };
}
```

**분리 이유**

1. **재사용**: 같은 목록 로딩 로직을 `HomePage`(통계·최근 4건), `IdeasPage`(검색·필터·정렬), `ProfilePage`(내가 작성한 글) 세 화면이 그대로 쓴다. 훅이 없으면 세 페이지에 `useState` 3개 + `try/catch/finally` + `useEffect`가 중복된다.
2. **관심사 분리**: 페이지 컴포넌트는 "어떤 레이아웃을 그릴지"에만 집중하고, "언제 로딩이고 실패 시 무엇을 보여 줄지"는 훅이 소유한다. 서비스(`ideaService.js`)가 바뀌어도 훅만 수정하면 된다.
3. **테스트·디버깅 용이**: 로딩/에러/데이터 상태 전이를 화면 없이 독립적으로 검토할 수 있고, `refetch`를 `ErrorState`의 `onRetry`에 그대로 꽂아 재시도 UI가 한 줄로 연결된다.
4. **경합 방지 캡슐화**: `requestId` ref(위 코드)로 먼저 보낸 요청이 늦게 끝나도 최신 요청만 상태를 덮어쓰게 막는다. 이 규칙을 모든 화면이 자동으로 공유한다.

| 훅 | 파일 | 돌려주는 것 | 쓰는 화면 |
| --- | --- | --- | --- |
| `useIdeas()` | `src/hooks/useIdeas.js:8-39` | `ideas, loading, error, refetch` | HomePage, IdeasPage, ProfilePage |
| `useIdeaDetail(id)` | `src/hooks/useIdeaDetail.js:7-62` | `idea, loading, error, notFound, removing, refetch, removeIdea` | IdeaDetailPage, IdeaEditPage |
| `useIdeaForm(initialValues)` | `src/hooks/useIdeaForm.js:63-90` | `values, errors, setErrors, setField, handleChange, validate, reset` (+ `validateIdeaForm`, `toFormValues`) | IdeaForm (IdeaNewPage·IdeaEditPage 공용) |

---

## 7. 라우팅

| 경로 | 페이지 | 비고 |
| --- | --- | --- |
| `/` | `HomePage` | 대시보드 요약 + 최근 아이디어 |
| `/ideas` | `IdeasPage` | 목록 + 검색/카테고리/상태 필터 + 정렬 |
| `/ideas/new` | `IdeaNewPage` | 새 아이디어 등록 |
| `/ideas/:id` | `IdeaDetailPage` | 상세 + 삭제 |
| `/ideas/:id/edit` | `IdeaEditPage` | 수정 |
| `/login` | `LoginPage` | 로그인 / 회원가입 |
| `/profile` | `ProfilePage` | `ProtectedRoute` 보호 |
| `*` | `NotFoundPage` | 404 |

---

## 8. 배포 (Vercel)

1. Vercel에서 GitHub 저장소 `1-2-react-spa`를 Import
2. Framework Preset: **Vite** (Build Command `npm run build`, Output Directory `dist`)
3. Environment Variables에 등록
   - `VITE_SUPABASE_URL` = Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = Supabase anon key
4. Deploy — `vercel.json`의 rewrite로 `/ideas/:id` 같은 클라이언트 라우트 직접 진입도 `index.html`로 연결됩니다.

---

## 9. 에러 유형별 안내 및 재시도 전략 (#13)

에러는 **발생 지점마다 다른 경로로 포착**되어 사용자에게 "무엇이 실패했는지 + 원본 오류 메시지 + 다음에 할 수 있는 행동"을 함께 보여 줍니다. 아래 라인 번호는 커밋 `5d4bdda` 기준입니다.

### 9-1. 공통 에러 처리 흐름

| 단계 | 파일:라인 (심볼) | 하는 일 |
| --- | --- | --- |
| 1. 설정 확인 | `src/lib/supabase.js:3-6, 12-14, 16-23` (`isSupabaseConfigured`, `requireSupabase`) | `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`가 없으면 요청을 보내기 전에 `.env 파일을 확인해 주세요.` 안내 `Error`를 던진다 |
| 2. 서비스 래핑 | `src/lib/ideaService.js:5-8` (`wrapError`) + 각 CRUD 함수 `29, 42, 55, 69, 78` | 작업별 한국어 안내(`아이디어 목록을 불러오지 못했습니다.` / `…등록하지 못했습니다.` / `…수정하지 못했습니다.` / `…삭제하지 못했습니다.`) 뒤에 원본 Supabase·PostgREST `error.message`를 괄호로 붙여 `new Error(...)`로 던진다 |
| 3. 훅에서 포착 | `src/hooks/useIdeas.js:21-31`, `src/hooks/useIdeaDetail.js:25-40, 47-59` | `try / catch / finally`로 `error` 상태에 메시지를 저장하고 `loading`을 해제. 목록 실패 시 `setIdeas([])`(`useIdeas.js:27`)로 이전 데이터 잔상을 지운다 |
| 4. 공통 UI 표시 | `src/components/ErrorState.jsx:6-27`, `src/components/IdeaList.jsx:23-31` | `role="alert"` 영역에 제목·메시지를 표시하고, `onRetry`가 전달되면 **`다시 시도` 버튼**(`ErrorState.jsx:22-26`)을 렌더링 |
| 5. 재시도 | `src/hooks/useIdeas.js:14-32, 38` (`load`, `refetch: load`) → `src/pages/IdeasPage.jsx:131` `onRetry={refetch}` | 버튼 클릭 → `load()` 재실행 → `setLoading(true)`·`setError(null)`(`L18-19`) → 스피너 → 성공 시 목록, 실패 시 최신 메시지 |

### 9-2. 에러 유형별 구분·안내

| 에러 유형 | 원인 · 실제 응답 | 코드에서의 처리 | 사용자에게 보이는 것 |
| --- | --- | --- | --- |
| **설정 누락** | `.env`에 `VITE_SUPABASE_URL`·`VITE_SUPABASE_ANON_KEY`가 없음 | `supabase.js:6,12-14`에서 `supabase = null` → `requireSupabase()`(`L16-23`)가 요청 전에 throw → 훅 `catch` → `error` | ErrorState에 "Supabase 환경 변수(…)가 설정되지 않았습니다. .env 파일을 확인해 주세요." + `다시 시도` 버튼 |
| **네트워크 오류** | 오프라인·DNS 실패·서버 연결 불가. postgrest-js가 `{ message: "TypeError: Failed to fetch", status: 0, code: "" }`로 반환 | `fetchIdeas` 등에서 `if (error) throw wrapError(error, '아이디어 목록을 불러오지 못했습니다.')`(`ideaService.js:29,42,55,69,78`) → `"아이디어 목록을 불러오지 못했습니다. (TypeError: Failed to fetch)"` → 훅 `catch` → `error` | ErrorState + `다시 시도` 버튼 → `refetch()`가 로딩 스피너를 보여 주며 재요청 |
| **권한/RLS 오류** | 테이블 RLS 정책 거부·GRANT 누락 → PostgREST 403, `code: "42501"` | **조회**: 서비스에서 `wrapError` → 훅 `error` → ErrorState. **등록·수정**: `IdeaForm.jsx:55-68` `catch` → `setSubmitError` → 상단 배너(`L73-77`). **삭제**: `useIdeaDetail.js:53-55` `setError` 후 `false` 반환 → `IdeaDetailPage.jsx:36-38` 오류 토스트 + `L91-93` compact ErrorState | 작업별 한국어 안내 + 괄호 안 원본 PostgREST 메시지가 함께 표시됨 |
| **존재하지 않는 ID** | `/ideas/:id`에 없는 UUID. `.single()`이면 PostgREST가 406 + `PGRST116`(`JSON object requested, multiple (or no) rows returned`)을 반환하지만, 이 앱은 `.maybeSingle()`(`ideaService.js:40`)을 사용해 **0행이면 에러 없이 `data: null`** 을 받는다 (`PGRST116`은 `.maybeSingle()`에서 2행 이상일 때만 발생하며 그때는 `wrapError` → ErrorState) | `useIdeaDetail.js:27-33`: `!data` → `setNotFound(true)`, `idea = null`. `error`를 설정하지 않아 ErrorState가 아닌 별도 분기로 보낸다 | `IdeaDetailPage.jsx:62-77` / `IdeaEditPage.jsx:53-68`: EmptyState "아이디어를 찾을 수 없습니다 / 삭제되었거나 존재하지 않는 아이디어입니다" + `목록으로 돌아가기`. 같은 ID를 다시 조회해도 결과가 같으므로 재시도 버튼 대신 목록 이동을 제공 |
| **클라이언트 입력 오류** | 필수값 누락, 0 이상의 정수가 아님, 원가 > 판매가, 설명 5자 미만 등 | 요청 전 `validateIdeaForm`(`useIdeaForm.js:27-57`)이 필드별 `errors` 객체를 반환 → `validate`(`L78-82`) → `setErrors`. `IdeaForm.jsx:47-52`는 필드 에러 + 상단 배너 `입력값을 확인해 주세요. N개 항목에 문제가 있습니다.` 표시. 서버 호출 없음 | 각 입력 아래 `role="alert"` 필드 에러 문구(`Input.jsx:38-48`, `Select.jsx:47-57`, `Textarea.jsx:42-52`)와 상단 에러 배너 |
| **인증 오류** | 잘못된 비밀번호, 중복 가입, Supabase 미설정 | `AuthContext.jsx:36-46` `signIn`·`signUp`이 `{ data, error }` 반환 → `LoginPage.jsx:69-92`가 `로그인에 실패했습니다: ${error.message}` / `회원가입에 실패했습니다: ${error.message}`로 `submitError` 설정 (예외는 `catch L91-92`) | 로그인 카드 상단 배너(`LoginPage.jsx:132-136`) |
| **삭제 실패** | 삭제 요청 중 RLS/네트워크 오류 | `useIdeaDetail.js:47-59` `removeIdea`: `setRemoving(true)` → `deleteIdea(id)` → 실패 시 `setError(err.message)`(`L54`)·`return false` → `IdeaDetailPage.jsx:36-38` 오류 토스트 | 오류 토스트 + `IdeaDetailPage.jsx:91-93` compact ErrorState, 확인 박스의 `삭제 확인` 버튼으로 재시도(`removing` 로딩 `L169-176`) |

### 9-3. 재시도 전략

- **수동 재시도(사용자 주도)**: 자동 재시도나 지수 백오프는 넣지 않았습니다. 공개 데이터 소량 조회·CRUD 앱에서 실패 원인(오프라인, 설정 누락, RLS)에 따라 대응이 다르고, 자동 재요청은 무료 API를 불필요하게 두드릴 수 있어 **명시적 `다시 시도` 버튼**으로 통일했습니다.
- **재시도 버튼 연결 지점** — 목록: `IdeasPage.jsx:131`, `HomePage.jsx:121`, `ProfilePage.jsx:90` / 상세·수정: `IdeaDetailPage.jsx:52`, `IdeaEditPage.jsx:43`. 모두 훅의 `refetch`(=`load`)를 그대로 전달합니다.
- **재시도 중 피드백**: `load()`가 시작되면 `setLoading(true)`·`setError(null)`(`useIdeas.js:18-19`, `useIdeaDetail.js:21-23`) → `IdeaList.jsx:19-21`이 `LoadingState` 스피너를 보여 주고, 성공 시 목록·상세로 바뀝니다.
- **경합 방지**: 여러 번 눌러도 `requestId` ref(`useIdeas.js:12,15-16,23-30`, `useIdeaDetail.js:13,18-19,27,35-39`)가 마지막 요청의 응답만 상태에 반영합니다.
- **재시도가 무의미한 경우**: 존재하지 않는 ID(`notFound`)는 같은 요청을 반복해도 결과가 같으므로 `ErrorState` 대신 `EmptyState` + `목록으로 돌아가기`를 보여 줍니다. 입력 검증 실패는 필드를 고친 뒤 다시 제출하도록 안내합니다.

---

## 10. 주요 상태 변경 지점 매핑 (#14)

모든 흐름은 **이벤트 → `setState` → 파생 값(`useMemo`)·effect → 리렌더** 순서입니다. 라인 번호는 커밋 `5d4bdda` 기준입니다.

| 사용자 동작 / 이벤트 | 상태 변경 지점 (파일:라인 · 심볼) | 파생 값 · 후속 동작 (파일:라인) | 화면 결과 |
| --- | --- | --- | --- |
| 필터·검색어·정렬 변경 (`onChange`) | `src/pages/IdeasPage.jsx:33-36` `handleFilterChange` → `setFilters` (state `L29`) | `useMemo` `L40-64` `filteredIdeas`가 `ideas`를 `filter` 후 `sort` 재계산, `isFiltered` `L66` | `IdeaList` `L127-150` 재렌더, 결과 수 `L122-124`, 빈 결과 문구 `L132-149` |
| 필터 초기화 | `IdeasPage.jsx:38` `resetFilters` → `setFilters(EMPTY_FILTERS)` | `filteredIdeas` 재계산 | 버튼 `L115` / 빈 상태의 `필터 초기화` `L141` |
| 폼 입력값 변경 (`onChange`) | `src/components/IdeaForm.jsx:85,100,111,128,143,168` `onChange={handleChange}` → `src/hooks/useIdeaForm.js:72-76` `handleChange` → `setValues`(`L74`) + 해당 필드 에러 제거(`L75`) | 마진 미리보기 `useMemo` `IdeaForm.jsx:30-41`(`values.price`·`values.cost` 의존) → 렌더 `L151-158`. 검증은 제출 시 `validate`(`useIdeaForm.js:78-82`) → `validateIdeaForm`(`L27-57`) | 입력값·필드 에러 해제·예상 마진/마진율 미리보기 즉시 갱신 |
| 폼 제출 검증 | `IdeaForm.jsx:47` `validate()` → `useIdeaForm.js:78-82` → `setErrors`(`L80`) | `IdeaForm.jsx:48-52` `errorCount` → `setSubmitError` | `Input`/`Select`/`Textarea`의 `error` prop → 필드별 에러 + 상단 배너(`L73-77`) |
| 새 아이디어 저장 성공 | `IdeaForm.jsx:54` `setSubmitting(true)` → `L56` `await onSubmit` → `src/pages/IdeaNewPage.jsx:18` `createIdea(values, user?.id ?? null)` | `L19` `addToast('새 아이디어가 등록되었습니다.', 'success')` → `L20` `navigate('/ideas/' + created.id)`. 실패: `IdeaForm.jsx:64-65` `setSubmitError`, `finally L67` `setSubmitting(false)` | 버튼 로딩·입력 `disabled`(`L90,103,114,132,147,172,176`) → 성공 시 토스트 후 상세 페이지로 이동 |
| 아이디어 수정 저장 성공 | `IdeaForm.jsx:56` `onSubmit` → `src/pages/IdeaEditPage.jsx:25` `updateIdea(id, values)` | `L26` `addToast('아이디어가 수정되었습니다.', 'success')` → `L27` `navigate('/ideas/' + id)` | 상세 페이지로 이동 + 성공 토스트 |
| 삭제 확인 → 삭제 성공 | `src/pages/IdeaDetailPage.jsx:156` `setConfirming(true)` → `L173` `onClick={handleDelete}`(`L31-39`) → `src/hooks/useIdeaDetail.js:47-59` `removeIdea`: `setRemoving(true)`(`L48`) → `deleteIdea(id)`(`L51`) | 성공: `IdeaDetailPage.jsx:34` `addToast('아이디어가 삭제되었습니다.', 'info')` → `L35` `navigate('/ideas')`. 실패: `useIdeaDetail.js:54` `setError` → `false` → `IdeaDetailPage.jsx:37` 오류 토스트 | 확인 박스 `L165-186`, 삭제 중 로딩 `L169-176`, 성공 시 목록으로 이동 |
| 목록·상세 데이터 로드 | `src/hooks/useIdeas.js:34-36` `useEffect` → `load`(`L14-32`: `setLoading(true)` `L18`, `setError(null)` `L19`) / `src/hooks/useIdeaDetail.js:43-45` → `load`(`L15-41`) | `fetchIdeas`(`ideaService.js:22-31`) → `setIdeas(data)`(`useIdeas.js:23`) / `fetchIdeaById`(`ideaService.js:34-44`) → `setIdea` 또는 `setNotFound(true)`(`useIdeaDetail.js:28-33`) | `LoadingState` → 목록 본문 또는 `ErrorState`/`EmptyState` |
| 테마 토글 | `src/components/Layout.jsx:58` `onClick={toggleTheme}` → `src/context/ThemeContext.jsx:31-33` `toggleTheme` → `setTheme`(`L32`) | `useEffect` `ThemeContext.jsx:22-29`: `document.documentElement.dataset.theme = theme`(`L23`), `localStorage.setItem('menu-idea-note-theme', theme)`(`L25`) | `src/index.css:35,71` `:root[data-theme='dark']` 변수 전환. 새로고침 시 `getInitialTheme`(`L6-17`, `localStorage` → `prefers-color-scheme`) → `useState(getInitialTheme)`(`L20`)로 복원 |
| 로그인 / 회원가입 | `src/pages/LoginPage.jsx:70` `signIn` / `L78` `signUp` → `src/context/AuthContext.jsx:36-46` | 성공: `LoginPage.jsx:75-76` / `84-85` `addToast` + `navigate(from, { replace: true })`. 구독: `AuthContext.jsx:25-28` `onAuthStateChange` → `setUser` | 헤더 로그인 상태(`Layout.jsx:65-78`)·`/profile` 접근 갱신, `ProtectedRoute.jsx:18-20` 통과 |
| 로그아웃 | `Layout.jsx:70` `onClick={handleSignOut}`(`L21-29`) → `AuthContext.jsx:48-52` `signOut` | 성공: `addToast('로그아웃되었습니다.', 'info')` `L27` + `navigate('/')` `L28`. 실패: `L24` 오류 토스트 | 헤더가 `로그인` 링크로 바뀜 |
| 토스트 알림 | `src/context/ToastContext.jsx:20-30` `addToast(message, type)` → `setToasts`(`L24`) | `setTimeout(() => removeToast(id), 3200)`(`L4, L25`) | `ToastContainer.jsx:12-25` 우측 하단 토스트, 3.2초 뒤 자동 제거·`×`로 즉시 닫기 |
| 보호 라우트(`/profile`) 진입 | `src/components/ProtectedRoute.jsx:10-22` | `initializing`이면 `LoadingState`(`L14-16`), `!user`이면 `<Navigate to="/login" replace state={{ from: location.pathname }} />`(`L18-20`) | 미로그인 시 `/login`, 로그인 후 원래 경로 복귀(`LoginPage.jsx:27, 76`) |

---

## 11. SPA 라우팅 · 404 · 새로고침 처리 (#15)

### 11-1. 라우팅 구조

```
src/main.jsx:6-9   createRoot → <StrictMode><App /></StrictMode>
src/App.jsx:29-55  ThemeProvider → ToastProvider → AuthProvider → BrowserRouter(L32) → Routes(L33)
  └─ <Route element={<Layout />}> (L34)  — 헤더·네비게이션·테마 토글·푸터·<Outlet />(Layout.jsx:84)
       ├─ "/"               → HomePage        (L35)
       ├─ "/ideas"          → IdeasPage       (L36)
       ├─ "/ideas/new"      → IdeaNewPage     (L37)
       ├─ "/ideas/:id"      → IdeaDetailPage  (L38)
       ├─ "/ideas/:id/edit" → IdeaEditPage    (L39)
       ├─ "/login"          → LoginPage       (L40)
       ├─ "/profile"        → ProtectedRoute > ProfilePage (L41-48)
       └─ "*"               → NotFoundPage    (L49)
```

- **`BrowserRouter`**(`App.jsx:32`)를 사용해 `/ideas/:id` 같은 깔끔한 History API URL을 씁니다(해시 `#` 없음). 그래서 **서버가 모르는 경로로 직접 진입·새로고침할 때 `index.html`을 대신 돌려주는 fallback**이 필요하고, 이를 `vercel.json` rewrite가 담당합니다.
- **`*` NotFoundPage**(`App.jsx:49` → `src/pages/NotFoundPage.jsx:6-26`): 정의되지 않은 모든 경로는 `404 페이지를 찾을 수 없습니다` 화면과 `홈으로 돌아가기`·`아이디어 목록 보기` 링크를 보여 줍니다.
- **`/ideas/:id`에 없는 id**: 라우트는 매칭되지만 데이터가 없는 경우로, `fetchIdeaById`의 `.maybeSingle()` null → `useIdeaDetail.js:28-33` `notFound=true` → `IdeaDetailPage.jsx:62-77` / `IdeaEditPage.jsx:53-68`의 EmptyState("찾을 수 없습니다" + 목록 이동)로 처리합니다(§9-2).
- **보호 라우트 `/profile`**: `ProtectedRoute.jsx:18-20`이 비로그인 사용자를 `/login`으로 `replace` 이동시키고 `state.from`을 남겨 로그인 후 원래 경로로 복귀시킵니다(`LoginPage.jsx:27,76`).

### 11-2. Vercel 새로고침 404 방지 (`vercel.json`)

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

- Vercel은 정적 호스팅이므로, rewrite가 없으면 브라우저에서 `/ideas/abc`를 새로고침할 때 서버에 그 파일이 없어 **404**가 나옵니다.
- 위 rewrites 규칙(`vercel.json:1-3`)은 모든 경로 `/(.*)`를 `/index.html`로 내부 연결합니다. 브라우저 주소는 `/ideas/abc` 그대로 유지되고, 다시 로드된 React 앱의 `BrowserRouter`가 `location.pathname`을 읽어 `IdeaDetailPage`를 렌더링합니다.
- `/assets/*.js`·`/favicon.svg` 같은 실제 정적 파일은 Vercel이 파일을 먼저 찾아 그대로 서빙하고, 파일이 없는 경로만 rewrite로 `index.html`이 반환됩니다.
- Vercel 설정: Framework Preset **Vite**, Build Command `npm run build`, Output Directory `dist`, 환경 변수 `VITE_SUPABASE_URL`·`VITE_SUPABASE_ANON_KEY` 등록. 배포 후 `/ideas/:id` 직접 URL 새로고침과 상세 이동에서 rewrite가 동작하는 것을 확인했습니다.

---

## 12. 백엔드(BaaS) 선택: Supabase vs Firebase 및 연동 경험 (#16)

### 12-1. Supabase vs Firebase 비교

| 비교 항목 | Supabase (이 프로젝트 선택) | Firebase |
| --- | --- | --- |
| 데이터 모델 | **PostgreSQL 관계형** — 스키마·타입·`NOT NULL`·트리거·JOIN | Cloud Firestore / Realtime Database — NoSQL 문서형(컬렉션-문서) |
| 스키마·쿼리 도구 | Dashboard **SQL Editor**에서 테이블·RLS 정책·트리거를 SQL 한 묶음으로 실행. 테이블을 자동으로 REST API(PostgREST)로 노출해 `supabase.from('menu_ideas').select().eq().order()` 체이닝 사용 | 보안 규칙·복합 인덱스는 별도 설정/CLI, 조건·정렬에 맞춘 인덱스 설계 필요 |
| 클라이언트 SDK | `@supabase/supabase-js` **하나로 DB REST + Auth** 를 함께 사용 (`src/lib/supabase.js:12-14`) | Firebase Authentication SDK + Firestore SDK를 각각 연동 |
| 리전 | 프로젝트 생성 시 `Northeast Asia (Seoul)` / `ap-northeast-2` 선택 (이 프로젝트 ref `awwrysdacqdnfncejyta`) | 서울 리전(`asia-northeast1/3`) 선택 가능하나 제품별 설정 |
| 접근 제어 | 테이블 단위 **RLS(SQL 정책)** + `GRANT` | Firestore Security Rules(자체 문법) |
| 이번 과제와의 적합성 | 메뉴명·카테고리·상태·가격·원가처럼 **컬럼이 고정된 표 형식 데이터**와 필터·정렬·통계(평균 마진율)에 관계형이 자연스러움 | 문서형은 스키마가 유연하지만 이번 과제의 표 형식 데이터에는 과하고, SQL 통계·제약을 직접 쓰기 어려움 |

### 12-2. 왜 Supabase를 선택했나

1. **관계형 데이터 적합**: 아이디어는 `title, category, price, cost, status, description` 컬럼이 고정되어 있고, 목록 필터(카테고리·상태·검색어)·정렬(마진율·판매가)·홈 통계(평균 마진율)처럼 SQL이 자연스러운 작업이 많아 PostgreSQL이 맞았습니다.
2. **SQL Editor 한 곳에서 세팅**: 테이블 생성 + RLS 활성화 + 정책 4개 + `GRANT` + `updated_at` 트리거 + 샘플 데이터를 SQL 한 번에 붙여 넣어 재현 가능하게 세팅할 수 있었습니다(§5-3).
3. **무료 플랜에서 서울 리전**: 지연을 줄이려 `Northeast Asia (Seoul)` / `ap-northeast-2`를 골랐고, 무료 플랜에서도 이 리전과 Auth·REST를 그대로 쓸 수 있었습니다.
4. **REST + Auth 일체형**: `supabase-js` 하나로 CRUD(`ideaService.js`)와 이메일 로그인(`AuthContext.jsx`)을 처리해, 별도 서버·두 벌의 SDK 없이 React 앱에서 바로 호출할 수 있었습니다.

### 12-3. 연동 과정에서 겪은 경험과 해결

1. **프로젝트 생성**: Supabase 콘솔에서 이메일 인증·hCaptcha 확인을 거쳐 가입하고 조직 `eofund`에 프로젝트 `menu-idea-note`(ref `awwrysdacqdnfncejyta`, Seoul `ap-northeast-2`)를 생성했습니다. Project URL과 anon key를 확보해 `.env`(로컬)와 Vercel 환경 변수에 등록했습니다.
2. **테이블·데이터 매핑**: `menu_ideas` 테이블을 만들고(§5-1) 프론트의 camelCase 폼 값(`toPayload`, `ideaService.js:10-19`)을 snake_case 컬럼으로 변환했습니다. `title`·`description`은 `trim()`, `price`·`cost`는 `Number()`로 타입을 맞췄고, `user_id`는 로그인 상태일 때만 `user.id`를 기록해 `/profile`의 ‘내가 작성한 아이디어’(`ProfilePage.jsx:20-23`)에서 거릅니다.
3. **RLS 정책 설계**: Supabase는 테이블을 만들면 RLS를 켜는 것을 권장하며, RLS만 켜고 정책이 없으면 모든 요청이 거부됩니다. 이 앱은 **과제 채점자가 로그인 없이도 목록·상세·등록·수정·삭제를 테스트**할 수 있어야 해서 `anon`·`authenticated` 모두에 select/insert/update/delete 정책 4개를 허용하고 `GRANT`를 줬습니다(`§5-2, §5-3`). 대신 이 정책은 공개 데모·채점용이라는 트레이드오프를 인지하고 있고, 실서비스라면 `user_id = auth.uid()` 기준으로 insert/update/delete를 제한하고 select는 공개 범위에 따라 나누는 정책으로 조여야 합니다.
4. **`updated_at` 자동 갱신 트리거**: 수정 시 `updated_at`이 그대로 남는 문제를 막기 위해 `set_updated_at()` 함수와 `before update` 트리거(`§5-3`)를 만들었습니다. 앱의 `updateIdea`도 `updated_at: new Date().toISOString()`을 함께 보내(`ideaService.js:64`) 트리거가 없더라도 갱신되게 이중으로 처리했습니다.
5. **Auth `Confirm email` 설정**: 기본값(켜짐)이면 회원가입 후 세션이 바로 생기지 않아 시연·채점 중 로그인이 막힙니다. Authentication → Sign In / Providers에서 **Confirm email을 끄고**(`§5-4`) 가입 즉시 `data.session`이 반환되게 했습니다(`LoginPage.jsx:83-85`). 세션이 없을 때는 “가입 확인 메일을 보냈습니다” 안내로 대비했습니다(`L86-88`). Site URL·Redirect URLs에도 배포 URL과 로컬 개발 URL을 등록했습니다.
6. **`.env` 분리와 설정 누락 대비**: `VITE_SUPABASE_URL`·`VITE_SUPABASE_ANON_KEY`는 `.env`에 두고 `.gitignore:27`로 제외했습니다(저장소에는 `.env.example`만 커밋). `supabase.js:3-6`에서 설정 여부를 검사하고 `requireSupabase()`(`L16-23`)가 누락 시 원인을 알려 주도록 했습니다. anon key는 브라우저에 노출되도록 설계된 공개 키이며, 실제 데이터 보호는 RLS가 담당합니다.
7. **없는 ID의 처리(`PGRST116` 회피)**: 상세 조회에 `.single()`을 쓰면 0행일 때 PostgREST가 `PGRST116` 에러를 돌려줘 “없는 데이터”를 에러로밖에 다룰 수 없습니다. `.maybeSingle()`(`ideaService.js:40`)으로 바꿔 0행이면 에러 없이 `data: null`을 받고, `useIdeaDetail.js:28-33`에서 `notFound` 상태로 분기해 EmptyState("찾을 수 없습니다")를 보여 줍니다.

### 12-4. 결론

- 표 형식 데이터·SQL 통계·무료 서울 리전·REST/Auth 일체형이라는 과제 요구에 **Supabase(PostgreSQL + Auth)** 가 Firebase보다 적합했습니다.
- 결과적으로 배포 URL(`https://1-2-react-spa.vercel.app`)에서 목록·상세·등록·수정·삭제, 로그인/회원가입·보호 라우트까지 동작을 확인했습니다.
- 남은 과제는 RLS 정책을 실서비스 수준(소유자 기준 쓰기 제한)으로 조이는 일이며, 현재 정책은 채점 편의를 위한 공개 데모 설정임을 명시합니다.

---

## 13. AI 사전평가 16개 항목 대응 현황

| # | 평가 항목(요약) | 이 저장소의 대응 | 위치 |
| --- | --- | --- | --- |
| 1 | 라우트 5개 이상·라우터 설정·Not Found 페이지 | 8개 라우트 + `BrowserRouter` + `*` NotFoundPage | §7, §11, `src/App.jsx:32-52`, `src/pages/NotFoundPage.jsx` |
| 2 | 백엔드 연동 CRUD 전체 흐름 | Supabase `menu_ideas` 목록·상세·등록·수정·삭제 | §1, §5, `src/lib/ideaService.js:22-80` |
| 3 | 로딩/에러/빈 상태 UI | 공통 `LoadingState`·`ErrorState`·`EmptyState`·`IdeaList` 4분기 | §6-4, §9, `src/components/IdeaList.jsx:19-52` |
| 4 | 폼 검증 + 제출 중 UI | `validateIdeaForm` + 필드/상단 에러 + `submitting` 로딩·비활성 | §6-5, §10, `src/hooks/useIdeaForm.js:27-57`, `src/components/IdeaForm.jsx:43-69,176` |
| 5 | 배포 URL 및 배포 환경 CRUD 동작 | Vercel 배포 + 환경 변수 등록 | §8, https://1-2-react-spa.vercel.app |
| 6 | 커스텀 훅 분리·분리 이유 | `useIdeas`·`useIdeaDetail`·`useIdeaForm` + 분리 이유 | §6-1, §6-6, `src/hooks/*` |
| 7 | pages/components/hooks 폴더 분리·이유 | 5개 폴더 역할·분리 이유 표 | §3, §6-1 |
| 8 | 재사용 컴포넌트 8개 이상 + 분할 기준 | 16개 컴포넌트 목록·책임·props 표 | §6-1, `src/components/*` |
| 9 | 상태 UI 공통 컴포넌트 재사용 | `IdeaList`가 상태 컴포넌트를 묶어 홈·목록·마이페이지에서 재사용 | §6-4, `src/components/IdeaList.jsx` |
| 10 | 훅 예시 코드 + 분리 이유 | `useIdeas` 전체 코드 + 4가지 분리 이유 | §6-6 |
| 11 | props vs state 차이 | 비교 표 + 이 앱의 예 + 소유 원칙 | §6-2 |
| 12 | `useEffect` 실행 시점·의존성 배열 예제 | 실행 시점 설명 + 4개 실제 effect 표 | §6-3 |
| 13 | 에러 유형별 안내·재시도 전략 | 유형별 표 + 공통 흐름 + 수동 재시도·경합 방지 | §9 |
| 14 | 상태 변경 지점 파일·라인 매핑 | 13개 흐름 파일:라인 표 | §10 |
| 15 | SPA 라우팅·404/새로고침 처리 | `BrowserRouter`·`*`·`vercel.json` rewrite | §11, `vercel.json:1-3` |
| 16 | BaaS 선택 비교·연동 경험 | Supabase vs Firebase 비교 + 연동 경험 7가지 | §12 |
