import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'route_token';

export const session = {
  getToken: (): Promise<string | null> => AsyncStorage.getItem(KEY),
  saveToken: (token: string) => AsyncStorage.setItem(KEY, token),
  clear: () => AsyncStorage.removeItem(KEY),
};
