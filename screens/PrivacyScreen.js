import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Easing } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from 'react-native-vector-icons';

export default function PrivacyScreen() {
  const navigation = useNavigation();
  const fadeAnim = new Animated.Value(0); // Fade-in animation

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Policy</Text>
      </View>

      {/* Scrollable Content with Fade-in Animation */}
      <Animated.ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        opacity={fadeAnim}
      >
        {/* Section 1: Introduction */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>1. Introduction</Text>
          <Text style={styles.text}>
            Welcome to RaysleKaab! Your privacy is important to us. This Privacy Policy explains how we collect, use,
            and protect your personal information when you use our services.
          </Text>
        </View>

        {/* Section 2: Data Collection */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>2. Data We Collect</Text>
          <Text style={styles.text}>
            We collect personal data such as your name, email, phone number, and payment details. This data helps us
            provide services and improve your experience.
          </Text>
        </View>

        {/* Section 3: How We Use Your Data */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>3. How We Use Your Data</Text>
          <Text style={styles.text}>
            Your data is used to process bookings, send reminders, and ensure secure transactions. We respect your
            privacy and do not share your data with third parties without your consent.
          </Text>
        </View>

        {/* Section 4: Security Measures */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>4. Data Security</Text>
          <Text style={styles.text}>
            We implement robust security measures to protect your personal data. However, no system is 100% secure, and
            we cannot guarantee complete security.
          </Text>
        </View>

        {/* Section 5: Your Rights */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>5. Your Rights</Text>
          <Text style={styles.text}>
            You have the right to access, update, or delete your data. If you have any requests or concerns, feel free
            to contact us.
          </Text>
        </View>

        {/* Section 6: Contact */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>6. Contact Us</Text>
          <Text style={styles.text}>
            For questions or concerns about this policy, contact us at support@rayslekaab.com.
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#8827eb", // Use your base color for the header
    paddingTop: 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  backButton: {
    padding: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginLeft: 20,
    fontFamily: "Arial",
  },
  scrollContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 50,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },
});
