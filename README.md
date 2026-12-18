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

### 6-1. 컴포넌트 분리 기준

- **페이지(`pages/`)**: 라우트 단위. 데이터 훅을 호출하고 레이아웃을 조립하며, URL 파라미터(`useParams`)나 내비게이션(`useNavigate`)을 다룬다.
- **기능 컴포넌트(`components/`)**: 여러 화면에서 재사용되거나 한 가지 책임만 갖는 UI(폼, 목록, 카드, 상태 표시). 도메인 로직은 훅·서비스로, 표현은 props로 분리한다.
- **훅(`hooks/`)**: 데이터 요청과 로딩/에러/빈 상태, 폼 상태/검증처럼 재사용되는 상태 로직.
- **서비스(`lib/`)**: Supabase 호출(CRUD)과 순수 헬퍼(마진율 계산, 포맷)만 둔다. 컴포넌트는 `supabase`를 직접 모른다.

### 6-2. props vs state

- **props**: 부모가 내려 주는 읽기 전용 값·콜백 (`IdeaCard`의 `idea`, `Button`의 `variant`/`loading`, `Input`의 `error`).
- **state**: 컴포넌트가 스스로 바꾸는 값 — 입력값(`useState` in `useIdeaForm`), 필터/검색어(`IdeasPage`), 로딩·에러·데이터(`useIdeas`, `useIdeaDetail`), 전역 상태(테마, 토스트, 로그인 사용자).
- **원칙**: 한 곳에서만 쓰는 값은 그 컴포넌트의 state, 여러 곳에서 쓰는 값은 가장 가까운 공통 부모의 state나 Context, 서버 데이터는 훅이 소유한다. 파생 값(필터 결과, 통계)은 별도 state로 두지 않고 `useMemo`로 계산한다.

### 6-3. `useEffect` 의존성

- `useIdeas`의 `useEffect(() => { load(); }, [load])` — `load`는 `useCallback(…, [])`으로 참조가 안정적이라 한 번만 실행된다.
- `useIdeaDetail(id)`의 `load`는 `useCallback(…, [id])`이라 `id`가 바뀔 때만 다시 요청한다.
- `ThemeContext`의 `useEffect(…, [theme])` — 테마가 바뀔 때만 `<html data-theme>`와 `localStorage`를 동기화한다.
- `AuthContext`의 구독(`onAuthStateChange`)은 마운트 시 한 번 등록하고 cleanup에서 `unsubscribe`한다.
- 요청 경합은 `requestId` ref로 막아, 먼저 보낸 요청의 응답이 늦게 와도 최신 상태를 덮어쓰지 않는다.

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
