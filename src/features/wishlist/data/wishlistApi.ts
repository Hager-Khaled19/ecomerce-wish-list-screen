import { request } from '../../../core/apiClient';

export type ProductDto = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  category?: { name: string };
};

type ListResponse = { data: ProductDto[] };

export const wishlistApi = {
  get: () => request<ListResponse>('/wishlist', { auth: true }),
  add: (productId: string) =>
    request('/wishlist', { method: 'POST', body: { productId }, auth: true }),
  remove: (productId: string) =>
    request(`/wishlist/${productId}`, { method: 'DELETE', auth: true }),
  addToCart: (productId: string) =>
    request('/cart', { method: 'POST', body: { productId }, auth: true }),
  sampleProducts: () => request<ListResponse>('/products?limit=3'),
};
