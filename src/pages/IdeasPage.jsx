import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import IdeaList from '../components/IdeaList';
import Input from '../components/Input';
import Select from '../components/Select';
import { useIdeas } from '../hooks/useIdeas';
import {
  ALL_OPTION,
  CATEGORIES,
  SORT_OPTIONS,
  STATUSES,
  calculateMarginRate,
} from '../lib/constants';

const EMPTY_FILTERS = {
  search: '',
  category: ALL_OPTION,
  status: ALL_OPTION,
  sort: 'latest',
};

/**
 * IdeasPage (/ideas) — 목록 + 검색어/카테고리/상태 필터 + 정렬
 * 필터링·정렬 결과는 useMemo로 계산한다.
 */
export default function IdeasPage() {
  const { ideas, loading, error, refetch } = useIdeas();
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const { search, category, status, sort } = filters;

  const handleFilterChange = useCallback((event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const filteredIdeas = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const list = ideas.filter((idea) => {
      if (category !== ALL_OPTION && idea.category !== category) return false;
      if (status !== ALL_OPTION && idea.status !== status) return false;
      if (keyword) {
        const haystack = `${idea.title} ${idea.description}`.toLowerCase();
        if (!haystack.includes(keyword)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'margin') {
      sorted.sort(
        (a, b) => calculateMarginRate(b.price, b.cost) - calculateMarginRate(a.price, a.cost),
      );
    } else if (sort === 'price') {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }
    return sorted;
  }, [ideas, search, category, status, sort]);

  const isFiltered = search.trim() !== '' || category !== ALL_OPTION || status !== ALL_OPTION;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Ideas</p>
          <h1 className="page-title">메뉴 아이디어 목록</h1>
          <p className="page-lead">검색과 필터로 아이디어를 찾아보고, 마진율 순으로 정렬해 볼 수 있습니다.</p>
        </div>
        <Link to="/ideas/new" className="btn btn--primary btn--md">
          + 새 아이디어
        </Link>
      </div>

      <section className="filter-bar" aria-label="아이디어 검색 및 필터">
        <Input
          id="idea-search"
          name="search"
          label="검색어"
          placeholder="메뉴명 또는 설명으로 검색"
          value={search}
          onChange={handleFilterChange}
        />
        <Select
          id="idea-category-filter"
          name="category"
          label="카테고리"
          options={[ALL_OPTION, ...CATEGORIES]}
          value={category}
          onChange={handleFilterChange}
        />
        <Select
          id="idea-status-filter"
          name="status"
          label="상태"
          options={[ALL_OPTION, ...STATUSES]}
          value={status}
          onChange={handleFilterChange}
        />
        <Select
          id="idea-sort"
          name="sort"
          label="정렬"
          options={SORT_OPTIONS}
          value={sort}
          onChange={handleFilterChange}
        />
        {isFiltered && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="filter-bar__reset">
            필터 초기화
          </Button>
        )}
      </section>

      {!loading && !error && (
        <p className="result-count" aria-live="polite">
          전체 <strong>{ideas.length}</strong>개 중 <strong>{filteredIdeas.length}</strong>개 표시
        </p>
      )}

      <IdeaList
        ideas={filteredIdeas}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyIcon={isFiltered ? '🔍' : '🍽️'}
        emptyTitle={isFiltered ? '조건에 맞는 아이디어가 없습니다' : '아직 아이디어가 없습니다'}
        emptyDescription={
          isFiltered
            ? '검색어나 필터 조건을 바꿔 보세요.'
            : '첫 번째 메뉴 아이디어를 등록해 보세요.'
        }
        emptyAction={
          isFiltered ? (
            <Button variant="secondary" onClick={resetFilters}>
              필터 초기화
            </Button>
          ) : (
            <Link to="/ideas/new" className="btn btn--primary btn--md">
              새 아이디어 등록
            </Link>
          )
        }
      />
    </div>
  );
}
