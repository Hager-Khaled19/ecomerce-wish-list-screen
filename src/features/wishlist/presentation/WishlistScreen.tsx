import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';
import type { ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../../../theme/colors.ts';
import { logoutUser } from '../../../services/authService.ts';
import type { WishlistItem } from '../domain/usecases';
import { useWishlist } from './useWishlist';
import WishlistCard from './WishlistCard';

type Props = { navigation: any };
type StateProps = {
  text: string;
  action?: string | null;
  onPress?: () => void;
};

export default function WishlistScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');

  const onSessionExpired = useCallback(async () => {
    await logoutUser();
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'SignIn' }] });
  }, [navigation]);

  const wishlist = useWishlist(onSessionExpired);
  const { load } = wishlist;

  useFocusEffect(
    useCallback(() => {
      load().catch(console.warn);
    }, [load]),
  );

  const visible = wishlist.items.filter(item =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const renderItem: ListRenderItem<WishlistItem> = ({ item }) => (
    <WishlistCard
      item={item}
      busy={wishlist.busyIds.includes(item.id)}
      onRemove={() => wishlist.remove(item)}
      onAddToCart={() => wishlist.addToCart(item)}
    />
  );

  const renderState = () => {
    if (wishlist.error) {
      return (
        <State text={wishlist.error} action="Retry" onPress={wishlist.retry} />
      );
    }
    if (query) {
      return <State text="No products match your search" />;
    }
    return (
      <State
        text="Your wishlist is empty"
        action={__DEV__ ? 'Add sample products' : null}
        onPress={wishlist.addSamples}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <Image
        source={require('../../../assets/images/logo_blue.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.header}>
        <View style={styles.search}>
          <Image
            source={require('../../../assets/icons/search.png')}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="what do you search for?"
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>
        <Image
          source={require('../../../assets/icons/cart.png')}
          style={styles.cart}
        />
      </View>

      {wishlist.loading ? (
        <ActivityIndicator
          style={styles.loader}
          size="large"
          color={colors.primary}
        />
      ) : (
        <FlatList
          data={wishlist.error && !wishlist.items.length ? [] : visible}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          refreshing={wishlist.refreshing}
          onRefresh={wishlist.refresh}
          ListEmptyComponent={renderState()}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
}

function State({ text, action = null, onPress }: StateProps) {
  return (
    <View style={styles.state}>
      <Text style={styles.stateText}>{text}</Text>
      {action && (
        <TouchableOpacity style={styles.stateButton} onPress={onPress}>
          <Text style={styles.stateButtonText}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  logo: { width: 66, height: 26, marginLeft: 16, marginTop: 8 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: { width: 22, height: 22, marginRight: 8 },
  input: { flex: 1, color: colors.textPrimary, paddingVertical: 0 },
  cart: { width: 26, height: 26, marginLeft: 16 },
  loader: { flex: 1 },
  list: { padding: 16, flexGrow: 1 },
  state: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stateText: { color: colors.textPrimary, fontSize: 16, textAlign: 'center' },
  stateButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 28,
    paddingVertical: 10,
  },
  stateButtonText: { color: colors.white, fontWeight: '600' },
});
