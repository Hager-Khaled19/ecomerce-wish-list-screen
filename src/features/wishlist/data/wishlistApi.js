import { request } from '../../../core/apiClient';

export const wishlistApi = {
  get: () => request('/wishlist', { auth: true }),
  add: productId =>
    request('/wishlist', { method: 'POST', body: { productId }, auth: true }),
  remove: productId =>
    request(`/wishlist/${productId}`, { method: 'DELETE', auth: true }),
  addToCart: productId =>
    request('/cart', { method: 'POST', body: { productId }, auth: true }),
  sampleProducts: () => request('/products?limit=3'),
};
