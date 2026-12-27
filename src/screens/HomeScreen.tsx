import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { Header, Status } from '../components/Common';
import { catalogApi, useRemote } from '../features/catalog/catalog';
import { wishlistApi } from '../features/wishlist/data/wishlistApi';

const banners = [
  require('../assets/images/banner_1.png'),
  require('../assets/images/banner_2.png'),
  require('../assets/images/banner_3.png'),
];

const loadHome = async () => {
  const categories = await catalogApi.categories();
  const home = categories.find(c => c.name === 'Home');
  let products = home ? await catalogApi.products(home._id) : [];
  if (!products.length) {
    products = await catalogApi.products();
  }
  return { categories, products };
};

export default function HomeScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const { data, error, retry } = useRemote(loadHome);
  const width = useWindowDimensions().width - 32;
  const match = (text: string) =>
    text.toLowerCase().includes(query.trim().toLowerCase());

  const like = async (id: string) => {
    try {
      await wishlistApi.add(id);
      Alert.alert('تم', 'اتضاف للـ Wishlist');
    } catch (e: any) {
      Alert.alert('خطأ', e.message);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header value={query} onChange={setQuery} />
      <ScrollView contentContainerStyle={styles.content}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
        >
          {banners.map((source, i) => (
            <Image key={i} source={source} style={[styles.banner, { width }]} />
          ))}
        </ScrollView>
        {!data ? (
          <Status error={error} retry={retry} />
        ) : (
          <>
            <View style={styles.row}>
              <Text style={styles.heading}>Categories</Text>
              <Text
                style={styles.link}
                onPress={() => navigation.navigate('Categories')}
              >
                view all
              </Text>
            </View>
            <ScrollView horizontal>
              {data.categories
                .filter(c => match(c.name))
                .map(c => (
                  <TouchableOpacity
                    key={c._id}
                    style={styles.category}
                    onPress={() =>
                      navigation.navigate('Categories', { id: c._id })
                    }
                  >
                    <Image source={{ uri: c.image }} style={styles.circle} />
                    <Text style={styles.name} numberOfLines={2}>
                      {c.name}
                    </Text>
                  </TouchableOpacity>
                ))}
            </ScrollView>
            <Text style={styles.heading}>Home Appliance</Text>
            <ScrollView horizontal>
              {data.products
                .filter(p => match(p.title))
                .map(p => (
                  <View key={p._id} style={styles.product}>
                    <Image
                      source={{ uri: p.imageCover }}
                      style={styles.photo}
                    />
                    <Text style={styles.heart} onPress={() => like(p._id)}>
                      ♡
                    </Text>
                    <Text style={styles.name} numberOfLines={1}>
                      {p.title}
                    </Text>
                    <Text style={styles.name}>EGP {p.price}</Text>
                  </View>
                ))}
            </ScrollView>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 16 },
  banner: { height: 170, borderRadius: 14 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginVertical: 12,
  },
  link: { color: colors.textPrimary },
  category: { width: 90, alignItems: 'center', marginRight: 8 },
  circle: { width: 84, height: 84, borderRadius: 42, marginBottom: 6 },
  name: { color: colors.textPrimary, textAlign: 'center', fontSize: 13 },
  product: { width: 140, marginRight: 12 },
  photo: { width: 140, height: 130, borderRadius: 14 },
  heart: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    textAlign: 'center',
    fontSize: 20,
    color: colors.primary,
  },
});
