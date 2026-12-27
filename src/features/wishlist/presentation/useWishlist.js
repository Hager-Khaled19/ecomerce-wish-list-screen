import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { wishlistUseCases } from '../di';

export function useWishlist(onSessionExpired) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [busyIds, setBusyIds] = useState([]);

  const handle = useCallback(
    (err, title = null) => {
      if (err.type === 'unauthorized') {
        onSessionExpired();
      } else if (title) {
        Alert.alert(title, err.message);
      }
    },
    [onSessionExpired],
  );

  const load = useCallback(async () => {
    try {
      setItems(await wishlistUseCases.getWishlist());
      setError(null);
    } catch (err) {
      setError(err.message);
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

  const remove = async item => {
    const index = items.findIndex(i => i.id === item.id);
    setItems(list => list.filter(i => i.id !== item.id));
    try {
      await wishlistUseCases.removeFromWishlist(item.id);
    } catch (err) {
      setItems(list => [...list.slice(0, index), item, ...list.slice(index)]);
      handle(err, 'المنتج ما اتمسحش');
    }
  };

  const addToCart = async item => {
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
    items, loading, refreshing, error, busyIds,
    load, refresh, retry, remove, addToCart, addSamples,
  };
}