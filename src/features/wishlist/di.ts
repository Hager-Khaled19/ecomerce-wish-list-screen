import { wishlistApi } from './data/wishlistApi';
import { createWishlistRepository } from './data/wishlistRepository';
import { createWishlistUseCases } from './domain/usecases';

export const wishlistUseCases = createWishlistUseCases(
  createWishlistRepository(wishlistApi),
);
