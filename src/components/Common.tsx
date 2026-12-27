import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { colors } from '../theme/colors.ts';

type HeaderProps = {
  value: string;
  onChange: (text: string) => void;
};

type StatusProps = {
  error: string | null;
  retry: () => void;
};

export function Header({ value, onChange }: HeaderProps) {
  return (
    <View style={styles.header}>
      <Image
        source={require('../assets/images/logo_blue.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.row}>
        <View style={styles.search}>
          <Image
            source={require('../assets/icons/search.png')}
            style={styles.icon}
          />
          <TextInput
            style={styles.input}
            placeholder="what do you search for?"
            placeholderTextColor={colors.textSecondary}
            value={value}
            onChangeText={onChange}
          />
        </View>
        <Image
          source={require('../assets/icons/cart.png')}
          style={styles.cart}
        />
      </View>
    </View>
  );
}

export function Status({ error, retry }: StatusProps) {
  if (!error) {
    return <ActivityIndicator style={styles.status} color={colors.primary} />;
  }
  return (
    <TouchableOpacity style={styles.status} onPress={retry}>
      <Text style={styles.error}>
        {error}
        {'\n'}Tap to retry
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingVertical: 8 },
  logo: { width: 66, height: 26, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 25,
    paddingHorizontal: 14,
  },
  icon: { width: 22, height: 22, marginRight: 8 },
  input: { flex: 1, color: colors.textPrimary, paddingVertical: 0 },
  cart: { width: 26, height: 26, marginLeft: 16 },
  status: { padding: 24 },
  error: { textAlign: 'center', color: colors.danger },
});
