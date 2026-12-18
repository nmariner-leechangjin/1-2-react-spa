import { useCallback, useState } from 'react';
import { CATEGORIES, STATUSES } from '../lib/constants';

export const EMPTY_IDEA_FORM = {
  title: '',
  category: CATEGORIES[0],
  price: '',
  cost: '',
  status: STATUSES[0],
  description: '',
};

/** 서버(DB)의 아이디어 객체를 폼 입력값(문자열) 형태로 변환 */
export function toFormValues(idea) {
  if (!idea) return { ...EMPTY_IDEA_FORM };
  return {
    title: idea.title ?? '',
    category: CATEGORIES.includes(idea.category) ? idea.category : CATEGORIES[0],
    price: idea.price != null ? String(idea.price) : '',
    cost: idea.cost != null ? String(idea.cost) : '',
    status: STATUSES.includes(idea.status) ? idea.status : STATUSES[0],
    description: idea.description ?? '',
  };
}

/** 폼 값 검증 — 필드별 에러 메시지 객체를 반환한다. */
export function validateIdeaForm(values) {
  const errors = {};
  const title = (values.title ?? '').trim();
  const priceText = String(values.price ?? '').trim();
  const costText = String(values.cost ?? '').trim();
  const description = (values.description ?? '').trim();

  if (!title) errors.title = '메뉴명을 입력해 주세요.';
  else if (title.length > 60) errors.title = '메뉴명은 60자 이하로 입력해 주세요.';

  if (!values.category) errors.category = '카테고리를 선택해 주세요.';
  else if (!CATEGORIES.includes(values.category)) errors.category = '목록에 있는 카테고리를 선택해 주세요.';

  if (priceText === '') errors.price = '예상 판매가를 입력해 주세요.';
  else if (!/^\d+$/.test(priceText)) errors.price = '판매가는 0 이상의 정수(원)로 입력해 주세요.';

  if (costText === '') errors.cost = '예상 원가를 입력해 주세요.';
  else if (!/^\d+$/.test(costText)) errors.cost = '원가는 0 이상의 정수(원)로 입력해 주세요.';

  if (!errors.price && !errors.cost && Number(costText) > Number(priceText)) {
    errors.cost = '원가는 판매가보다 클 수 없습니다.';
  }

  if (!values.status) errors.status = '상태를 선택해 주세요.';
  else if (!STATUSES.includes(values.status)) errors.status = '목록에 있는 상태를 선택해 주세요.';

  if (!description) errors.description = '메뉴 설명을 입력해 주세요.';
  else if (description.length < 5) errors.description = '설명은 5자 이상 입력해 주세요.';

  return errors;
}

/**
 * controlled input 폼 상태 관리 훅.
 * values / errors / handleChange / validate / reset을 제공한다.
 */
export function useIdeaForm(initialValues) {
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState({});

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }, []);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }, []);

  const validate = useCallback(() => {
    const nextErrors = validateIdeaForm(values);
    setErrors(nextErrors);
    return nextErrors;
  }, [values]);

  const reset = useCallback(() => {
    setValues({ ...EMPTY_IDEA_FORM });
    setErrors({});
  }, []);

  return { values, errors, setErrors, setField, handleChange, validate, reset };
}
