import 'react-native-gesture-handler';
import React from 'react';
import { View, StyleSheet, Dimensions, TouchableWithoutFeedback } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Animated, { useSharedValue, useAnimatedProps, withSpring } from 'react-native-reanimated';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import screens
import HomeScreen from './screens/HomeScreen';
import NotificationScreen from './screens/NotificationScreen';
import ProfileScreen from './screens/ProfileScreen';
import BookingScreen from './screens/BookingScreen';
import HistoryScreen from './screens/HistoryScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen'; 
import EditProfileScreen from './screens/EditProfileScreen'; 
import PaymentGatewayScreen from './screens/PaymentGatewayScreen'; 
import AboutUsScreen from './screens/AboutUsScreen'; 
import SettingsScreen from './screens/SettingsScreen'; 
import PrivacyScreen from './screens/PrivacyScreen'; // Correct import
import SplashScreenComponent from './screens/SplashScreen'; // Correct import
import NotificatinScreen from './screens/NotificatinScreen'; // Correct import
import FaqScreen from './screens/FaqScreen'; // Correct import
import CheckoutScreen from './screens/CheckoutScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
const { width } = Dimensions.get('window');
const tabWidth = width / 5;

// Animated Path Component
const AnimatedPath = Animated.createAnimatedComponent(Path);

// Tab Bar Custom Component
const CustomTabBar = ({ state, descriptors, navigation }) => {
  const translateX = useSharedValue(tabWidth / 2);

  const animatedProps = useAnimatedProps(() => {
    const x = translateX.value;
    const path = `M 0 0 H ${x - 47} Q ${x} 100 ${x + 47} 0 H ${width} V 70 H 0 Z`;
    return { d: path };
  });

  return (
    <View style={styles.container}>
      {/* SVG with the animated path */}
      <Svg width={width} height={70} style={styles.svg}>
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#6A00F4" />
            <Stop offset="1" stopColor="#9C27B0" />
          </LinearGradient>
        </Defs>
        <AnimatedPath animatedProps={animatedProps} fill="url(#gradient)" />
      </Svg>

      {/* Tab Icons */}
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
              translateX.value = withSpring(index * tabWidth + tabWidth / 2, {
                damping: 15,
                stiffness: 90,
              });
            }
          };

          return (
            <TouchableWithoutFeedback
              key={route.name}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
            >
              <View style={styles.tabItem}>
                <Animated.View
                  style={[
                    styles.iconContainer,
                    isFocused && {
                      transform: [{ translateY: -20 }, { scale: 1.2 }],
                      backgroundColor: '#9C27B0',
                      shadowColor: '#9C27B0',
                      shadowOffset: { width: 0, height: 0 },
                      shadowOpacity: 0.5,
                      shadowRadius: 10,
                      elevation: 5, // Ensure Android shadow
                    },
                  ]}
                >
                  <Ionicons
                    name={
                      route.name === 'Home'
                        ? 'home-outline'
                        : route.name === 'Booking'
                        ? 'book'
                        : route.name === 'Notifications'
                        ? 'chatbubble-ellipses-outline'
                        : route.name === 'Profile'
                        ? 'person-outline'
                        : 'cart-outline'
                    }
                    size={28}
                    color={isFocused ? 'white' : 'rgba(255, 255, 255, 0.7)'}
                  />
                </Animated.View>
              </View>
            </TouchableWithoutFeedback>
          );
        })}
      </View>
    </View>
  );
};

// Main App component
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen">
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreenComponent} // Correct component here
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AppTabs"
          component={AppTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
          options={{ headerTitle: 'Edit Profile' }}
        />
        <Stack.Screen
          name="PaymentGateway"
          component={PaymentGatewayScreen}
          options={{ headerTitle: 'Payment Methods' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ headerShown: false  }}
        />
        <Stack.Screen 
          name="AboutUs" 
          component={AboutUsScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Notificatin" 
          component={NotificatinScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Privacy"
          component={PrivacyScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Faq"
          component={FaqScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen
  name="Checkout"
  component={CheckoutScreen}
  options={{ headerTitle: '' }}
/>


      </Stack.Navigator>
    </NavigationContainer>
  );
}

// AppTabs is the Tab Navigator after login
function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }} // Hide the header for all tab screens
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Booking" component={BookingScreen} />
      <Tab.Screen name="Notifications" component={NotificationScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 80,
    backgroundColor: 'transparent',
  },
  svg: {
    position: 'absolute',
    bottom: 0,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    borderRadius: 30,
    backgroundColor: 'transparent',
    elevation: 0, // Added for Android shadow
  },
});
