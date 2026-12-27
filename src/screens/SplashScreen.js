import React, { useEffect } from 'react';
import { View, Image, StyleSheet, StatusBar } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import { colors } from '../theme/colors';
import { auth } from '../firebase/config';
import { session } from '../core/session';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(async () => {
      await auth.authStateReady();
      const token = await session.getToken();
      navigation.replace(auth.currentUser && token ? 'MainTabs' : 'SignIn');
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />

      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.4" />
            <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.25" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Ellipse cx="50%" cy="5%" rx="80%" ry="27%" fill="url(#glow)" />
        <Ellipse cx="50%" cy="95%" rx="80%" ry="27%" fill="url(#glow)" />
      </Svg>

      <Image
        source={require('../assets/images/logo_white.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { width: 210, height: 85 },
});
