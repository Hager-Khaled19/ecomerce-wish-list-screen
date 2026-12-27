import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { wishlistUseCases } from '../di';
import type { WishlistItem } from '../domain/usecases';
import type { AppError } from '../../../core/errors';

export function useWishlist(onSessionExpired: () => void) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyIds, setBusyIds] = useState<string[]>([]);

  const handle = useCallback(
    (err: unknown, title: string | null = null) => {
      const e = err as AppError;
      if (e.type === 'unauthorized') {
        onSessionExpired();
      } else if (title) {
        Alert.alert(title, e.message);
      }
    },
    [onSessionExpired],
  );

  const load = useCallback(async () => {
    try {
      setItems(await wishlistUseCases.getWishlist());
      setError(null);
    } catch (err) {
      setError((err as AppError).message);
      handle(err);
    } finally {
      setLoading(false);
    }
  }, [handle]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const retry = () => {
    setLoading(true);
    return load();
  };

  // بنشيل المنتج فوراً، ولو الطلب فشل بنرجعه مكانه
  const remove = async (item: WishlistItem) => {
    const index = items.findIndex(i => i.id === item.id);
    setItems(list => list.filter(i => i.id !== item.id));
    try {
      await wishlistUseCases.removeFromWishlist(item.id);
    } catch (err) {
      setItems(list => [...list.slice(0, index), item, ...list.slice(index)]);
      handle(err, 'المنتج ما اتمسحش');
    }
  };

  const addToCart = async (item: WishlistItem) => {
    setBusyIds(ids => [...ids, item.id]);
    try {
      await wishlistUseCases.addToCart(item.id);
      Alert.alert('تم', 'المنتج اتضاف للسلة');
    } catch (err) {
      handle(err, 'المنتج ما اتضافش للسلة');
    } finally {
      setBusyIds(ids => ids.filter(id => id !== item.id));
    }
  };

  const addSamples = async () => {
    setLoading(true);
    try {
      await wishlistUseCases.addSamples();
    } catch (err) {
      handle(err, 'ما قدرناش نضيف المنتجات');
    }
    await load();
  };

  return {
    items,
    loading,
    refreshing,
    error,
    busyIds,
    load,
    refresh,
    retry,
    remove,
    addToCart,
    addSamples,
  };
}
