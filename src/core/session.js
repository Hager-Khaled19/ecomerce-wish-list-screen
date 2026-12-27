import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'route_token';

export const session = {
  getToken: () => AsyncStorage.getItem(KEY),
  saveToken: token => AsyncStorage.setItem(KEY, token),
  clear: () => AsyncStorage.removeItem(KEY),
};
