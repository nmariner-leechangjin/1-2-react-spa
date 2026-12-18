// 앱 전반에서 공유하는 상수와 표시용 헬퍼 함수 모음

export const CATEGORIES = ['분식', '식사/덮밥', '음료/카페', '디저트', '사이드'];

export const STATUSES = ['구상중', '테스트중', '출시확정', '보류'];

// 상태별 Badge variant 매핑 (Badge 컴포넌트의 variant prop 분기에 사용)
export const STATUS_VARIANTS = {
  구상중: 'neutral',
  테스트중: 'info',
  출시확정: 'success',
  보류: 'warning',
};

export const SORT_OPTIONS = [
  { value: 'latest', label: '최신순' },
  { value: 'margin', label: '마진율 높은 순' },
  { value: 'price', label: '판매가 높은 순' },
];

export const ALL_OPTION = '전체';

export function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function formatPrice(value) {
  return `${toNumber(value).toLocaleString('ko-KR')}원`;
}

/**
 * 마진율(%) = (판매가 - 원가) / 판매가 * 100
 * 판매가가 0 이하면 0을 반환한다.
 */
export function calculateMarginRate(price, cost) {
  const p = toNumber(price);
  const c = toNumber(cost);
  if (p <= 0) return 0;
  return ((p - c) / p) * 100;
}

export function formatMarginRate(price, cost) {
  return `${calculateMarginRate(price, cost).toFixed(1)}%`;
}

export function formatMarginAmount(price, cost) {
  return formatPrice(toNumber(price) - toNumber(cost));
}

export function formatDate(iso) {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatDateTime(iso) {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
