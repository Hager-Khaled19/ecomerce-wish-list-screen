import { initializeApp } from 'firebase/app';
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAv-OLKhN97zHq0qjDPfIPwrTlL3kwlwp8',
  authDomain: 'routeecommerce-92ef0.firebaseapp.com',
  projectId: 'routeecommerce-92ef0',
  storageBucket: 'routeecommerce-92ef0.firebasestorage.app',
  messagingSenderId: '270407333474',
  appId: '1:270407333474:web:4bb89e1061b90ed6f9c33b',
  measurementId: 'G-8H6G6PE935',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
