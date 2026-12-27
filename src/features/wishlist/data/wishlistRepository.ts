import type { WishlistItem, WishlistRepository } from '../domain/usecases';
import type { ProductDto, wishlistApi } from './wishlistApi';

const toItem = (product: ProductDto): WishlistItem => ({
  id: product._id,
  title: product.title,
  image: product.imageCover,
  category: product.category?.name ?? '',
  price: product.priceAfterDiscount ?? product.price,
  oldPrice: product.priceAfterDiscount ? product.price : null,
});

export const createWishlistRepository = (
  api: typeof wishlistApi,
): WishlistRepository => ({
  async getItems() {
    const { data } = await api.get();
    return (data ?? []).filter(Boolean).map(toItem);
  },
  remove: id => api.remove(id),
  addToCart: id => api.addToCart(id),
  async addSamples() {
    const { data } = await api.sampleProducts();
    for (const product of data) {
      await api.add(product._id);
    }
  },
});
