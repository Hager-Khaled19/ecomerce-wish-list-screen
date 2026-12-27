export const createWishlistUseCases = repository => ({
  getWishlist: () => repository.getItems(),
  removeFromWishlist: id => repository.remove(id),
  addToCart: id => repository.addToCart(id),
  addSamples: () => repository.addSamples(),
});
