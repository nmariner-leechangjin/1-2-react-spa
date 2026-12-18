import { memo } from 'react';
import { Link } from 'react-router-dom';
import Badge from './Badge';
import Card from './Card';
import {
  STATUS_VARIANTS,
  calculateMarginRate,
  formatDate,
  formatMarginRate,
  formatPrice,
} from '../lib/constants';

/**
 * IdeaCard — 목록 카드 한 장. React.memo로 props(idea)가 바뀔 때만 다시 렌더링한다.
 */
function IdeaCard({ idea }) {
  const marginRate = calculateMarginRate(idea.price, idea.cost);
  const marginTone = marginRate >= 50 ? 'is-good' : marginRate < 20 ? 'is-low' : '';

  return (
    <Card interactive className="idea-card">
      <div className="idea-card__badges">
        <Badge variant="info" size="sm">
          {idea.category}
        </Badge>
        <Badge variant={STATUS_VARIANTS[idea.status] ?? 'neutral'} size="sm" dot>
          {idea.status}
        </Badge>
      </div>

      <h3 className="idea-card__title">
        <Link to={`/ideas/${idea.id}`}>{idea.title}</Link>
      </h3>
      <p className="idea-card__description">{idea.description}</p>

      <dl className="idea-card__meta">
        <div>
          <dt>판매가</dt>
          <dd>{formatPrice(idea.price)}</dd>
        </div>
        <div>
          <dt>원가</dt>
          <dd>{formatPrice(idea.cost)}</dd>
        </div>
        <div>
          <dt>마진율</dt>
          <dd className={marginTone}>{formatMarginRate(idea.price, idea.cost)}</dd>
        </div>
      </dl>

      <div className="idea-card__footer">
        <span className="idea-card__date">{formatDate(idea.created_at)}</span>
        <Link to={`/ideas/${idea.id}/edit`} className="text-link">
          수정
        </Link>
      </div>
    </Card>
  );
}

export default memo(IdeaCard);
