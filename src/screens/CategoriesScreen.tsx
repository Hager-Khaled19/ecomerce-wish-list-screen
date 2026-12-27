import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { Header, Status } from '../components/Common';
import { catalogApi, useRemote } from '../features/catalog/catalog';
import type { Subcategory } from '../features/catalog/catalog';

export default function CategoriesScreen({ route, navigation }: any) {
  const [query, setQuery] = useState('');
  const categories = useRemote(catalogApi.categories);
  const selected =
    categories.data?.find(c => c._id === route.params?.id) ??
    categories.data?.[0];
  const id = selected?._id;
  const load = useCallback(
    async (): Promise<Subcategory[]> =>
      id ? catalogApi.subcategories(id) : [],
    [id],
  );
  const subs = useRemote(load);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header value={query} onChange={setQuery} />
      {!selected ? (
        <Status error={categories.error} retry={categories.retry} />
      ) : (
        <View style={styles.body}>
          <ScrollView style={styles.side}>
            {categories.data?.map(c => (
              <TouchableOpacity
                key={c._id}
                style={[styles.item, c._id === id && styles.active]}
                onPress={() => navigation.setParams({ id: c._id })}
              >
                <Text style={styles.text}>{c.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <ScrollView style={styles.main}>
            <Text style={styles.title}>{selected.name}</Text>
            <Image source={{ uri: selected.image }} style={styles.banner} />
            {!subs.data ? (
              <Status error={subs.error} retry={subs.retry} />
            ) : (
              <View style={styles.grid}>
                {subs.data
                  .filter(s =>
                    s.name.toLowerCase().includes(query.trim().toLowerCase()),
                  )
                  .map(s => (
                    <View key={s._id} style={styles.cell}>
                      <Image
                        source={{ uri: selected.image }}
                        style={styles.thumb}
                      />
                      <Text style={styles.text}>{s.name}</Text>
                    </View>
                  ))}
              </View>
            )}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { flex: 1, flexDirection: 'row' },
  side: { flexGrow: 0, width: 120, backgroundColor: colors.surface },
  item: { padding: 14, borderLeftWidth: 4, borderLeftColor: 'transparent' },
  active: { backgroundColor: colors.white, borderLeftColor: colors.primary },
  main: { flex: 1, paddingHorizontal: 12 },
  title: { fontWeight: '600', color: colors.textPrimary, marginVertical: 8 },
  banner: { width: '100%', height: 100, borderRadius: 12, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: '33.3%',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 3,
  },
  thumb: { width: '100%', aspectRatio: 1, borderRadius: 8, marginBottom: 4 },
  text: { color: colors.textPrimary, fontSize: 12 },
});
