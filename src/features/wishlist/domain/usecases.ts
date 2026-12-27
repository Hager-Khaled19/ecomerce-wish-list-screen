export type WishlistItem = {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  oldPrice: number | null;
};

export interface WishlistRepository {
  getItems(): Promise<WishlistItem[]>;
  remove(id: string): Promise<unknown>;
  addToCart(id: string): Promise<unknown>;
  addSamples(): Promise<void>;
}

export const createWishlistUseCases = (repository: WishlistRepository) => ({
  getWishlist: () => repository.getItems(),
  removeFromWishlist: (id: string) => repository.remove(id),
  addToCart: (id: string) => repository.addToCart(id),
  addSamples: () => repository.addSamples(),
});
