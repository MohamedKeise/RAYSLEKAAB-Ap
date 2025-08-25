import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const [scale] = useState(new Animated.Value(1)); // For scale animation
  const [barberScale] = useState(new Animated.Value(1)); // For barber shop card animation

  const services = [
    { id: '1', name: 'Shaving', icon: 'cut', circleColor: 'rgba(255, 140, 0, 0.7)', iconColor: '#FFFFFF' },
    { id: '2', name: 'Haircut', icon: 'scissors', circleColor: 'rgba(0, 191, 255, 0.7)', iconColor: '#FFFFFF' },
    { id: '3', name: 'Hair Wash', icon: 'tint', circleColor: 'rgba(50, 205, 50, 0.7)', iconColor: '#FFFFFF' },
    { id: '4', name: 'Hair Color', icon: 'paint-brush', circleColor: 'rgba(255, 215, 0, 0.7)', iconColor: '#FFFFFF' },
    { id: '5', name: 'Makeup', icon: 'smile-o', circleColor: 'rgba(255, 20, 147, 0.7)', iconColor: '#FFFFFF' },
  ];

  const barbershops = [
    { id: '1', name: 'Somali Style Salon', location: 'Hargeisa', description: 'Expert in Somali cultural hairstyles.', rating: 4.8, distance: '2.5 km' },
    { id: '2', name: 'Modern Cuts', location: 'Berbera', description: 'Trendy haircuts and styles.', rating: 4.6, distance: '5.0 km' },
    { id: '3', name: 'Elite Barbers', location: 'Borama', description: 'Professional and elegant services.', rating: 4.7, distance: '10.0 km' },
    { id: '4', name: 'Golden Scissors', location: 'Hargeisa', description: 'Quality cuts and great ambiance.', rating: 4.9, distance: '1.5 km' },
    { id: '5', name: 'Urban Styles', location: 'Gabiley', description: 'Modern styles with a cultural touch.', rating: 4.5, distance: '8.2 km' },
  ];

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, friction: 3, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  const handleBarberPressIn = () => {
    Animated.spring(barberScale, { toValue: 1.05, friction: 3, useNativeDriver: true }).start();
  };

  const handleBarberPressOut = () => {
    Animated.spring(barberScale, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#6a00f4', '#b15ee0']} style={styles.header}>
        <View style={styles.logoContainer}>
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/tumaal.png')} style={styles.logo} />
        </View>
        <Text style={styles.appName}>RAYSLEKAAB</Text>
        <Ionicons name="ellipsis-horizontal" size={28} color="#fff" style={styles.settingsIcon} />
      </LinearGradient>

      {/* Explore Cards */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.exploreSection}>
        {[1, 2, 3, 4].map((_, index) => (
          <LinearGradient key={index} colors={['#6a00f4', '#b15ee0']} style={styles.exploreCard}>
            <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/back.png')} style={styles.exploreCardImage} />
            <View style={styles.exploreTextContainer}>
              <Text style={styles.discountText}>30% Off</Text>
              <Text style={styles.cardText}>Wedding Package</Text>
              <Text style={styles.cardSubText}>Hair-styling & treatment</Text>
              <TouchableOpacity
                style={styles.exploreButton}
                activeOpacity={0.7}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
              >
                <Text style={styles.exploreButtonText}>Explore</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        ))}
      </ScrollView>

      {/* Magical Services Section */}
      <Text style={styles.sectionTitle}>Services</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicesSection}>
        {services.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[styles.serviceCard, { backgroundColor: service.circleColor }]}
            activeOpacity={0.7}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <LinearGradient colors={['rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 0.6)']} style={styles.serviceCardOverlay} />
            <FontAwesome name={service.icon} size={50} color={service.iconColor} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>{service.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Greatest Barbershops of All Time */}
      <Text style={styles.sectionTitle}>Popular Barbershops</Text>
      {barbershops.map((item) => (
        <Animated.View key={item.id} style={[styles.barbershopCard, { transform: [{ scale: barberScale }] }]}>
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/barber.jpg')} style={styles.barbershopImage} />
          <View style={styles.barbershopDetails}>
            <Text style={styles.barbershopName}>{item.name}</Text>
            <Text style={styles.barbershopLocation}>
              <MaterialIcons name="location-pin" size={14} color="gray" /> {item.location}
            </Text>
            <Text style={styles.barbershopDescription}>{item.description}</Text>
            <View style={styles.ratingContainer}>
              <FontAwesome name="star" size={16} color="gold" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <Text style={styles.barbershopDistance}>
              <MaterialIcons name="place" size={14} color="gray" /> {item.distance}
            </Text>
            <TouchableOpacity
              style={styles.bookNowButton}
              activeOpacity={0.7}
              onPressIn={handleBarberPressIn}
              onPressOut={handleBarberPressOut}
            >
              <Text style={styles.bookNowText}>BOOK NOW</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, marginTop: 37 },
  logoContainer: { width: 65, height: 65, borderRadius: 35, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 },
  logo: { width: 60, height: 60 },
  appName: { fontSize: 23, fontWeight: 'bold', color: '#fff' },
  settingsIcon: { padding: 10 },
  exploreSection: { marginVertical: 20, paddingHorizontal: 10 },
  exploreCard: { flexDirection: 'row', width: width * 0.9, marginRight: 20, borderRadius: 25, padding: 20, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.2, shadowRadius: 15 },
  exploreCardImage: { width: 120, height: 120, borderRadius: 60, marginRight: 10 },
  exploreTextContainer: { justifyContent: 'center', alignItems: 'flex-start', paddingTop: 15 },
  discountText: { fontSize: 18, color: '#fff', fontWeight: 'bold' },
  cardText: { fontSize: 18, color: '#fff', fontWeight: '600', marginTop: 5 },
  cardSubText: { fontSize: 12, color: '#fff', marginTop: 5 },
  exploreButton: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, marginTop: 10, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 8, width: 150 },
  exploreButtonText: { fontSize: 16, color: '#6a00f4', fontWeight: '500' },
  sectionTitle: { fontSize: 19, fontWeight: 'bold', marginLeft: 20, marginVertical: 10, color: '#333' },
  servicesSection: { marginLeft: 10 },
  serviceCard: { width: 95, height: 95, borderRadius: 60, justifyContent: 'center', alignItems: 'center', marginRight: 15, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6 },
  serviceCardOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 60 },
  serviceIcon: { fontSize: 42 },
  serviceText: { fontSize: 12, fontWeight: 'bold', marginTop: 8, color: '#fff' },
  barbershopCard: { flexDirection: 'row', marginBottom: 20, marginHorizontal: 20, backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  barbershopImage: { width: 130, height: 130, borderRadius: 10 },
  barbershopDetails: { flex: 1, padding: 15 },
  barbershopName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  barbershopLocation: { fontSize: 14, color: '#888', marginTop: 5 },
  barbershopDescription: { fontSize: 14, color: '#555', marginTop: 5 },
  ratingContainer: { flexDirection: 'row', marginTop: 5, alignItems: 'center' },
  ratingText: { fontSize: 14, color: '#888', marginLeft: 5 },
  barbershopDistance: { fontSize: 12, color: '#6a00f4', marginTop: 10 },
  bookNowButton: { backgroundColor: 'rgba(106, 0, 244, 0.1)', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, marginTop: 10, alignItems: 'center', height: 35, width: 160 },
  bookNowText: { color: '#6a00f4', fontSize: 15, fontWeight: 'bold', textAlign: 'center', marginTop: 2 },
});

export default HomeScreen;
