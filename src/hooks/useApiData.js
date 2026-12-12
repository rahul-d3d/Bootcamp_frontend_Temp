import { useCallback, useEffect, useState } from 'react';
import { unwrapData } from '../utils/response';

export default function useApiData(loader, key = null) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((current) => current + 1), []);

  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(loader)
      .then((response) => { if (active) setState({ data: unwrapData(response), loading: false, error: '' }); })
      .catch((error) => { if (active) setState({ data: null, loading: false, error: error.message || 'Could not load this information.' }); });
    return () => { active = false; };
    // Loader functions are supplied inline; `key` controls when this request must reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, version]);

  return { ...state, reload };
}
