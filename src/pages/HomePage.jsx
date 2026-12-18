import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import IdeaList from '../components/IdeaList';
import StatCard from '../components/StatCard';
import { useAuth } from '../context/AuthContext';
import { useIdeas } from '../hooks/useIdeas';
import { STATUSES, calculateMarginRate, formatMarginRate } from '../lib/constants';

/**
 * HomePage (/) — 대시보드 요약 + 최근 아이디어
 * useIdeas로 받은 목록을 useMemo로 한 번만 순회해 통계를 계산한다.
 */
export default function HomePage() {
  const { ideas, loading, error, refetch } = useIdeas();
  const { user } = useAuth();

  const stats = useMemo(() => {
    const byStatus = Object.fromEntries(STATUSES.map((status) => [status, 0]));
    const categories = new Set();
    let marginSum = 0;
    let marginCount = 0;
    let topMarginIdea = null;
    let topMarginRate = -Infinity;

    ideas.forEach((idea) => {
      if (Object.hasOwn(byStatus, idea.status)) byStatus[idea.status] += 1;
      categories.add(idea.category);

      if (Number(idea.price) > 0) {
        const rate = calculateMarginRate(idea.price, idea.cost);
        marginSum += rate;
        marginCount += 1;
        if (rate > topMarginRate) {
          topMarginRate = rate;
          topMarginIdea = idea;
        }
      }
    });

    return {
      total: ideas.length,
      byStatus,
      categories: categories.size,
      avgMargin: marginCount > 0 ? marginSum / marginCount : 0,
      topMarginIdea,
      topMarginRate: marginCount > 0 ? topMarginRate : 0,
    };
  }, [ideas]);

  const recentIdeas = useMemo(() => ideas.slice(0, 4), [ideas]);

  return (
    <div className="page page--home">
      <section className="hero">
        <div className="hero__text">
          <p className="eyebrow">Codyssey React SPA Mission</p>
          <h1 className="page-title">메뉴 아이디어 노트</h1>
          <p className="page-lead">
            {user ? `${user.email}님, ` : ''}
            떠오르는 메뉴 아이디어를 기록하고 예상 판매가·원가로 마진율을 바로 확인해 보세요.
          </p>
        </div>
        <div className="hero__actions">
          <Link to="/ideas/new" className="btn btn--primary btn--lg">
            + 새 아이디어 등록
          </Link>
          <Link to="/ideas" className="btn btn--secondary btn--lg">
            전체 아이디어 보기
          </Link>
        </div>
      </section>

      {!loading && !error && (
        <section className="stat-grid" aria-label="아이디어 요약">
          <StatCard
            label="전체 아이디어"
            value={`${stats.total}개`}
            hint={`카테고리 ${stats.categories}종`}
            icon="📒"
          />
          <StatCard
            label="출시 확정"
            value={`${stats.byStatus['출시확정']}개`}
            hint={`테스트중 ${stats.byStatus['테스트중']}개 · 구상중 ${stats.byStatus['구상중']}개`}
            icon="✅"
            tone="success"
          />
          <StatCard
            label="평균 마진율"
            value={`${stats.avgMargin.toFixed(1)}%`}
            hint={
              stats.topMarginIdea
                ? `최고 마진: ${stats.topMarginIdea.title} (${formatMarginRate(stats.topMarginIdea.price, stats.topMarginIdea.cost)})`
                : '판매가가 입력된 아이디어가 없습니다'
            }
            icon="📈"
            tone="info"
          />
          <StatCard
            label="보류"
            value={`${stats.byStatus['보류']}개`}
            hint="당분간 보류해 둔 아이디어"
            icon="⏸️"
            tone="warning"
          />
        </section>
      )}

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">최근 아이디어</h2>
          <Link to="/ideas" className="text-link">
            전체 보기 →
          </Link>
        </div>

        <IdeaList
          ideas={recentIdeas}
          loading={loading}
          error={error}
          onRetry={refetch}
          emptyTitle="아직 등록된 아이디어가 없습니다"
          emptyDescription="새 아이디어를 등록해 첫 번째 메뉴를 구상해 보세요."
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
