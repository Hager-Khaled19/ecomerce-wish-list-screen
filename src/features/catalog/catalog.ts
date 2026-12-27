import { useCallback, useEffect, useState } from 'react';
import { request } from '../../core/apiClient';

export type Category = {
  _id: string;
  name: string;
  image: string;
};

export type Subcategory = {
  _id: string;
  name: string;
};

export type Product = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
};

const list = async <T>(path: string): Promise<T[]> =>
  (await request<{ data: T[] }>(path)).data;

export const catalogApi = {
  categories: () => list<Category>('/categories'),
  subcategories: (id: string) =>
    list<Subcategory>(`/categories/${id}/subcategories`),
  products: (id?: string) =>
    list<Product>(`/products?limit=10${id ? `&category[in]=${id}` : ''}`),
};

export function useRemote<T>(load: () => Promise<T>) {
  const [state, setState] = useState<{ data: T | null; error: string | null }>({
    data: null,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setState({ data: null, error: null });
    load()
      .then(data => {
        if (alive) {
          setState({ data, error: null });
        }
      })
      .catch((e: Error) => {
        if (alive) {
          setState({ data: null, error: e.message });
        }
      });
    return () => {
      alive = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt(n => n + 1), []);
  return { ...state, retry };
}
