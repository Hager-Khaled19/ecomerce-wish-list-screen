import React, { useEffect, useState } from 'react';
import {
  Text,
  TextInput,
  ScrollView,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme/colors';
import { auth } from '../firebase/config';
import { logoutUser } from '../services/authService';

type Form = { name: string; phone: string; address: string };

export default function AccountScreen({ navigation }: any) {
  const user = auth.currentUser;
  const key = `profile_${user?.uid}`;
  const [form, setForm] = useState<Form>({
    name: user?.displayName ?? '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(saved => {
        if (saved) {
          setForm(JSON.parse(saved));
        }
      })
      .catch(console.warn);
  }, [key]);

  const save = async () => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(form));
      Alert.alert('تم', 'البيانات اتحفظت');
    } catch (e: any) {
      Alert.alert('خطأ', e.message);
    }
  };

  const logout = async () => {
    await logoutUser();
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'SignIn' }] });
  };

  const field = (label: string, name: keyof Form) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={form[name]}
        onChangeText={v => setForm(f => ({ ...f, [name]: v }))}
      />
    </>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Welcome, {form.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {field('Your full name', 'name')}
        {field('Your mobile number', 'phone')}
        {field('Your Address', 'address')}
        <Button title="Save" color={colors.primary} onPress={save} />
        <Text style={styles.logout} onPress={logout}>
          Logout
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  title: { fontSize: 18, fontWeight: '600', color: colors.textPrimary },
  email: { color: colors.textSecondary, marginBottom: 16 },
  label: { color: colors.textPrimary, fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    color: colors.textPrimary,
  },
  logout: { color: colors.danger, textAlign: 'center', marginTop: 20 },
});
