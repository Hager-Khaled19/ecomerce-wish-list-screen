import { useCallback, useEffect, useState } from 'react';
import { request } from '../../core/apiClient';

const list = async path => (await request(path)).data;

export const catalogApi = {
  categories: () => list('/categories'),
  subcategories: id => list(`/categories/${id}/subcategories`),
  products: id => list(`/products?limit=10${id ? `&category[in]=${id}` : ''}`),
};

export function useRemote(load) {
  const [state, setState] = useState({ data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setState({ data: null, error: null });
    load()
      .then(data => alive && setState({ data, error: null }))
      .catch(e => alive && setState({ data: null, error: e.message }));
    return () => {
      alive = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt(n => n + 1), []);
  return { ...state, retry };
}
