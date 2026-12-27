import React from 'react';
import { Image, StyleSheet } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../theme/colors';

import SplashScreen from '../screens/SplashScreen.tsx';
import SignInScreen from '../screens/SignInScreen.tsx';
import SignUpScreen from '../screens/SignUpScreen.tsx';
import HomeScreen from '../screens/HomeScreen.tsx';
import CategoriesScreen from '../screens/CategoriesScreen.tsx';
import AccountScreen from '../screens/AccountScreen.tsx';
import WishlistScreen from '../features/wishlist/presentation/WishlistScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

type TabIcon = { active: ImageSourcePropType; inactive: ImageSourcePropType };

const tabIcons: Record<string, TabIcon> = {
  Home: {
    active: require('../assets/icons/home_active.png'),
    inactive: require('../assets/icons/home_inactive.png'),
  },
  Categories: {
    active: require('../assets/icons/category_active.png'),
    inactive: require('../assets/icons/category_inactive.png'),
  },
  Wishlist: {
    active: require('../assets/icons/heart_active.png'),
    inactive: require('../assets/icons/heart_inactive.png'),
  },
  Account: {
    active: require('../assets/icons/user_active.png'),
    inactive: require('../assets/icons/user_inactive.png'),
  },
};

function renderTabIcon(routeName: string, focused: boolean) {
  const source = focused
    ? tabIcons[routeName].active
    : tabIcons[routeName].inactive;
  return <Image source={source} style={styles.icon} resizeMode="contain" />;
}

function MainTabs() {
  return (
    <Tab.Navigator
      id={undefined}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          height: 72,
          paddingTop: 10,
        },
        tabBarIcon: ({ focused }) => renderTabIcon(route.name, focused),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        id={undefined}
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  icon: { width: 36, height: 36 },
});
