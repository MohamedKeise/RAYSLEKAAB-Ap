import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import Svg, { LinearGradient, Stop, Rect } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons"; // For modern icons

export default function AboutUsScreen() {
  const navigation = useNavigation();

  // Animation hooks
  const translateY = useRef(new Animated.Value(-80)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 700,
      useNativeDriver: true,
    }).start();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* Custom Gradient Header */}
      <Animated.View style={[styles.customHeader, { transform: [{ translateY }] }]}>
        {/* Gradient Background */}
        <View style={styles.gradientWrapper}>
          <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
            <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#6A00F4" />
              <Stop offset="1" stopColor="#9C27B0" />
            </LinearGradient>
            <Rect width="100%" height="100%" fill="url(#gradient)" />
          </Svg>
        </View>

        {/* Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="chevron-left" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Logo */}
        <Image source={require("C:/ReactNative/RAYSLEKAAB/assets/tumaal.png")} style={styles.logo} />

        {/* Header Title */}
        <Text style={styles.headerTitle}>RAYSLEKAAB</Text>
      </Animated.View>

      {/* About Section */}
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>About Us</Text>
        <Text style={styles.text}>
          RaysleKaab connects users to top barbers in Somaliland. We make booking and managing appointments easy for both customers and barbers.
        </Text>
      </Animated.View>

      {/* Mission & Vision */}
      <Animated.View style={[styles.card, { transform: [{ translateY }] }]}>
        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.text}>
          To streamline barber appointments, ensuring convenience and efficiency for users in Somaliland.
        </Text>
        <Text style={styles.sectionTitle}>Our Vision</Text>
        <Text style={styles.text}>
          To be the most trusted barber appointment platform in East Africa.
        </Text>
      </Animated.View>

      {/* Core Values Section */}
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Core Values</Text>
        <View style={styles.valuesContainer}>
          <View style={styles.valueItem}>
            <Ionicons name="bulb" size={32} color="#6C63FF" style={styles.icon} />
            <Text style={styles.valueText}>Innovation</Text>
          </View>
          <View style={styles.valueItem}>
            <Ionicons name="people" size={32} color="#6C63FF" style={styles.icon} />
            <Text style={styles.valueText}>Customer-Centric</Text>
          </View>
          <View style={styles.valueItem}>
            <Ionicons name="trophy" size={32} color="#6C63FF" style={styles.icon} />
            <Text style={styles.valueText}>Excellence</Text>
          </View>
          <View style={styles.valueItem}>
            <Ionicons name="shield-checkmark" size={32} color="#6C63FF" style={styles.icon} />
            <Text style={styles.valueText}>Reliability</Text>
          </View>
        </View>
      </Animated.View>

      {/* Team Section */}
      <Animated.View style={[styles.card, { transform: [{ translateY }] }]}>
        <Text style={styles.sectionTitle}>Meet Our Team</Text>
        <View style={styles.teamContainer}>
          <View style={styles.teamMember}>
            <Image source={require("C:/ReactNative/RAYSLEKAAB/assets/Mohamed.jpg")} style={styles.teamImage} />
            <Text style={styles.teamName}>Mohamed Kayse</Text>
            <Text style={styles.teamRole}>Lead Software Engineer</Text>
          </View>
        </View>
      </Animated.View>

      {/* Technology Stack */}
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Technology Stack</Text>
        <View style={styles.stackContainer}>
          <View style={styles.stackItem}>
            <Ionicons name="logo-react" size={32} color="#6C63FF" style={styles.icon} />
            <Text style={styles.stackText}>React Native</Text>
          </View>
          <View style={styles.stackItem}>
            <Ionicons name="logo-firebase" size={32} color="#FF8C00" style={styles.icon} />
            <Text style={styles.stackText}>Firebase</Text>
          </View>
          <View style={styles.stackItem}>
            <Ionicons name="logo-nodejs" size={32} color="#68A063" style={styles.icon} />
            <Text style={styles.stackText}>Node.js</Text>
          </View>
          <View style={styles.stackItem}>
            <Ionicons name="logo-android" size={32} color="#47A248" style={styles.icon} />
            <Text style={styles.stackText}>Android SDK</Text>
          </View>
        </View>
      </Animated.View>

      {/* Contact Section */}
      <Animated.View style={[styles.card, { transform: [{ translateY }] }]}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.text}>📧 Email: support@rayslekaab.com</Text>
        <Text style={styles.text}>📞 Phone: +252 63 3936074</Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f7",
  },
  customHeader: {
    marginTop: 36,
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: "center",
    justifyContent: "center",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    overflow: "hidden",
    height: 165,
  },
  gradientWrapper: {
    ...StyleSheet.absoluteFillObject,
  },
  backButton: {
    position: "absolute",
    left: 15,
    top: 25,
    padding: 10,
    backgroundColor: "#9a27b3",
    borderRadius: 50,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 45,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#fff",
    backgroundColor: "#fff",
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 15,
    padding: 25,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#6c63ff",
    marginBottom: 10,
    textAlign: "left",
    letterSpacing: 1.2,
  },
  text: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    textAlign: "left",
    marginVertical: 8,
  },
  valuesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginTop: 15,
  },
  valueItem: {
    alignItems: "center",
    marginBottom: 20,
    width: "40%",  // Make each item take up 40% of the row
  },
  icon: {
    marginBottom: 10,
  },
  valueText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  teamContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },
  teamMember: {
    alignItems: "center",
    marginHorizontal: 20,
  },
  teamImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#6c63ff",
  },
  teamName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#333",
  },
  teamRole: {
    fontSize: 16,
    color: "#777",
    fontStyle: "italic",
  },
  stackContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginTop: 20,
  },
  stackItem: {
    alignItems: "center",
    marginBottom: 20,
    width: "40%",
  },
  stackText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginTop: 8,
  },
});
