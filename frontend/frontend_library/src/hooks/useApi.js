import { useState, useEffect, useCallback } from 'react';

/**
 * Generic hook that calls an async API function and manages
 * loading / data / error state with a refetch capability.
 *
 * @param {() => Promise<any>} apiFn
 * @param {any[]} deps - dependency array for useCallback
 */
export function useApi(apiFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn();
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}
