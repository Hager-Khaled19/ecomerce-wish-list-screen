import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { colors } from '../../../theme/colors.ts';
import type { WishlistItem } from '../domain/usecases';

type Props = {
  item: WishlistItem;
  busy: boolean;
  onRemove: () => void;
  onAddToCart: () => void;
};

export default function WishlistCard({
  item,
  busy,
  onRemove,
  onAddToCart,
}: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.category} numberOfLines={1}>
          {item.category}
        </Text>
        <View style={styles.row}>
          <View style={styles.prices}>
            <Text style={styles.price}>EGP {item.price}</Text>
            {item.oldPrice ? (
              <Text style={styles.oldPrice}>EGP {item.oldPrice}</Text>
            ) : null}
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={onAddToCart}
            disabled={busy}
          >
            {busy ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>Add to Cart</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={styles.heart}
        onPress={onRemove}
        hitSlop={10}
        accessibilityLabel="Remove from wishlist"
      >
        <Text style={styles.heartText}>{'\u2665\uFE0E'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    height: 114,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  image: { width: 112, height: '100%', backgroundColor: colors.surface },
  info: { flex: 1, padding: 10, justifyContent: 'space-between' },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 36,
  },
  category: { color: colors.textSecondary, fontSize: 13 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  prices: { flexShrink: 1 },
  price: { color: colors.textPrimary, fontSize: 16, fontWeight: '600' },
  oldPrice: {
    color: colors.textSecondary,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    minWidth: 96,
    height: 34,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: colors.white, fontSize: 13, fontWeight: '600' },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  heartText: { color: colors.primary, fontSize: 18 },
});
