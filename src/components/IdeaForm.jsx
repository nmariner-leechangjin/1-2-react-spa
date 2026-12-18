import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import Input from './Input';
import Select from './Select';
import Textarea from './Textarea';
import { CATEGORIES, STATUSES, calculateMarginRate, formatPrice } from '../lib/constants';
import { useIdeaForm } from '../hooks/useIdeaForm';

/**
 * IdeaForm — 새 아이디어 등록(/ideas/new)과 수정(/ideas/:id/edit)에서 함께 쓰는 폼.
 * - controlled input (useIdeaForm)
 * - 필수값·숫자 검증: 필드별 에러 + 상단 에러 요약
 * - 제출 중: 모든 입력 비활성화 + 버튼 loading 표시
 * - 요청 실패: 상단 에러 배너에 서버 에러 메시지 표시
 */
export default function IdeaForm({
  initialValues,
  onSubmit,
  submitLabel = '저장',
  submittingLabel = '저장 중...',
  cancelTo = '/ideas',
  cancelLabel = '취소',
}) {
  const { values, errors, handleChange, validate } = useIdeaForm(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 판매가/원가가 유효한 숫자일 때만 예상 마진율을 미리 보여 준다.
  const marginPreview = useMemo(() => {
    const priceText = String(values.price ?? '').trim();
    const costText = String(values.cost ?? '').trim();
    if (!/^\d+$/.test(priceText) || !/^\d+$/.test(costText)) return null;
    const price = Number(priceText);
    const cost = Number(costText);
    if (price <= 0 || cost > price) return null;
    return {
      rate: calculateMarginRate(price, cost),
      amount: price - cost,
    };
  }, [values.price, values.cost]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const nextErrors = validate();
    const errorCount = Object.keys(nextErrors).length;
    if (errorCount > 0) {
      setSubmitError(`입력값을 확인해 주세요. ${errorCount}개 항목에 문제가 있습니다.`);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        title: values.title.trim(),
        category: values.category,
        price: Number(values.price),
        cost: Number(values.cost),
        status: values.status,
        description: values.description.trim(),
      });
    } catch (err) {
      setSubmitError(err?.message ?? '저장 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="idea-form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="form-banner form-banner--error" role="alert">
          {submitError}
        </div>
      )}

      <Input
        id="title"
        name="title"
        label="메뉴명"
        placeholder="예: 직화 제육 덮밥"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        hint="고객이 보게 될 메뉴 이름 (최대 60자)"
        maxLength={60}
        required
        disabled={submitting}
      />

      <div className="form-row">
        <Select
          id="category"
          name="category"
          label="카테고리"
          options={CATEGORIES}
          value={values.category}
          onChange={handleChange}
          error={errors.category}
          required
          disabled={submitting}
        />
        <Select
          id="status"
          name="status"
          label="상태"
          options={STATUSES}
          value={values.status}
          onChange={handleChange}
          error={errors.status}
          required
          disabled={submitting}
        />
      </div>

      <div className="form-row">
        <Input
          id="price"
          name="price"
          label="예상 판매가"
          type="text"
          inputMode="numeric"
          placeholder="예: 8500"
          suffix="원"
          value={values.price}
          onChange={handleChange}
          error={errors.price}
          hint="0 이상의 정수로 입력"
          required
          disabled={submitting}
        />
        <Input
          id="cost"
          name="cost"
          label="예상 원가"
          type="text"
          inputMode="numeric"
          placeholder="예: 3100"
          suffix="원"
          value={values.cost}
          onChange={handleChange}
          error={errors.cost}
          hint="재료비 기준, 판매가 이하로 입력"
          required
          disabled={submitting}
        />
      </div>

      {marginPreview && (
        <div className="margin-preview" aria-live="polite">
          <span className="margin-preview__label">예상 마진</span>
          <strong className="margin-preview__value">
            {formatPrice(marginPreview.amount)} ({marginPreview.rate.toFixed(1)}%)
          </strong>
        </div>
      )}

      <Textarea
        id="description"
        name="description"
        label="메뉴 설명 · 레시피 · 아이디어 메모"
        placeholder="어떤 메뉴인지, 재료와 조리 방법, 아이디어 메모를 자유롭게 적어 주세요."
        rows={6}
        maxLength={1000}
        value={values.description}
        onChange={handleChange}
        error={errors.description}
        hint="최소 5자 이상 입력해 주세요."
        required
        disabled={submitting}
      />

      <div className="idea-form__actions">
        <Button type="submit" loading={submitting} loadingText={submittingLabel} size="lg">
          {submitLabel}
        </Button>
        <Link to={cancelTo} className="btn btn--ghost btn--lg" aria-disabled={submitting}>
          {cancelLabel}
        </Link>
      </div>
    </form>
  );
}
