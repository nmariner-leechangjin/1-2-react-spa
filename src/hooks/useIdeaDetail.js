import { useCallback, useEffect, useRef, useState } from 'react';
import { deleteIdea, fetchIdeaById } from '../lib/ideaService';

/**
 * 아이디어 상세(/:id)와 삭제 요청을 관리하는 커스텀 훅.
 */
export function useIdeaDetail(id) {
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [removing, setRemoving] = useState(false);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    if (!id) return;

    requestId.current += 1;
    const currentRequest = requestId.current;

    setLoading(true);
    setError(null);
    setNotFound(false);

    try {
      const data = await fetchIdeaById(id);
      if (requestId.current !== currentRequest) return;
      if (data) {
        setIdea(data);
      } else {
        setIdea(null);
        setNotFound(true);
      }
    } catch (err) {
      if (requestId.current === currentRequest) {
        setError(err?.message ?? '아이디어를 불러오지 못했습니다.');
      }
    } finally {
      if (requestId.current === currentRequest) setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const removeIdea = useCallback(async () => {
    setRemoving(true);
    setError(null);
    try {
      await deleteIdea(id);
      return true;
    } catch (err) {
      setError(err?.message ?? '아이디어를 삭제하지 못했습니다.');
      return false;
    } finally {
      setRemoving(false);
    }
  }, [id]);

  return { idea, loading, error, notFound, removing, refetch: load, removeIdea };
}
