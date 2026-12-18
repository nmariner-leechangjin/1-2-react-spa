import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchIdeas } from '../lib/ideaService';

/**
 * 아이디어 목록 데이터와 로딩/에러 상태를 관리하는 커스텀 훅.
 * 화면에서는 이 훅이 돌려주는 ideas를 useMemo로 필터링·통계에 재사용한다.
 */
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

  useEffect(() => {
    load();
  }, [load]);

  return { ideas, loading, error, refetch: load };
}
