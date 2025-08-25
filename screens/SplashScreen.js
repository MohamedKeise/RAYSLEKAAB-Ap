import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Animated, Easing } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

export default function SplashScreenComponent({ navigation }) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.5);
  const rotateAnim = new Animated.Value(0);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();

      // Spinning the logo for 2.5 seconds
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 800, // Spin for 2.5 seconds
        easing: Easing.linear,
        useNativeDriver: true,
      }).start();

      // Start the glow effect after the spinning duration
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 4,
            tension: 80,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(pulseAnim, {
                toValue: 1.3,
                duration: 1000,
                useNativeDriver: true,
              }),
              Animated.timing(pulseAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
              }),
            ])
          ).start(),
        ]).start();
      }, 2500); // Start glow effect after the spin

      setTimeout(async () => {
        await SplashScreen.hideAsync();
        navigation.replace('Login');
      }, 8000); // Hide splash after the animation
    }

    prepare();
  }, []);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* Glowing Energy Ring */}
      <Animated.View
        style={[
          styles.halo,
          { transform: [{ scale: pulseAnim }] },
        ]}
      />

      {/* Spinning Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }, { rotate: rotateInterpolate }] },
        ]}
      >
        <View style={styles.glowEffect}>
          <View style={styles.logoWrapper}>
            <Image source={require('../assets/tumaal.png')} style={styles.logo} />
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  halo: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 6,
    borderColor: 'rgba(255, 223, 0, 0.5)',
    backgroundColor: 'rgba(255, 223, 0, 0.1)',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#ffffff',
    borderWidth: 5,
    borderColor: 'rgba(255, 215, 0, 0.9)',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.9,
    shadowRadius: 50,
    elevation: 30,
  },
  glowEffect: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  logoWrapper: {
    width: 160,
    height: 160,
    borderRadius: 80,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  logo: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
