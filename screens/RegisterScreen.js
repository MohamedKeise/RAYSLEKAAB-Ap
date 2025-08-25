import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Animated, Modal } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from "@expo/vector-icons"; 
import { createUserWithEmailAndPassword } from "firebase/auth";  
import { auth } from '../firebase/Config'; 

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState(""); 

  const [modalVisible, setModalVisible] = useState(false);  // For the success modal

  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);
  const bounceAnim = new Animated.Value(1);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([ 
        Animated.spring(bounceAnim, { toValue: 1.2, friction: 3, useNativeDriver: true }),
        Animated.spring(bounceAnim, { toValue: 1, friction: 3, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (username && email && phoneNumber && gender && password) {
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        setModalVisible(true);  // Show success modal
      } catch (error) {
        setError(error.message);
      }
    } else {
      setError("Please fill in all fields.");
    }
  };

  return (
    <LinearGradient
      colors={['#6a11cb', '#2575fc']} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Animated.View style={[styles.headerCurve, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.headerTitle}>Sign Up</Text>
        </Animated.View>

        <Animated.View style={[styles.card, { transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.description}>
            Create an account to start booking your Barber Shop appointments!
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Username"
            value={username}
            onChangeText={setUsername}
            placeholderTextColor="#aaa"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#aaa"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter Phone Number"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholderTextColor="#aaa"
          />

          <View style={styles.genderContainer}>
            <TouchableOpacity
              style={[styles.genderButton, gender === "Male" && styles.selectedButton]}
              onPress={() => setGender("Male")}
            >
              <Text style={styles.genderText}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, gender === "Female" && styles.selectedButton]}
              onPress={() => setGender("Female")}
            >
              <Text style={styles.genderText}>Female</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, gender === "Other" && styles.selectedButton]}
              onPress={() => setGender("Other")}
            >
              <Text style={styles.genderText}>Other</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Enter Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#aaa"
            />
            <MaterialIcons
              name="visibility-off"
              size={24}
              color="#ccc"
              style={styles.eyeIcon}
            />
          </View>

          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Confirm Password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholderTextColor="#aaa"
            />
            <MaterialIcons
              name="visibility-off"
              size={24}
              color="#ccc"
              style={styles.eyeIcon}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
            <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
              <Text style={styles.loginButtonText}>Sign Up</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View style={styles.socialIconsRow}>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="facebook" size={24} color="#3b5998" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="google" size={24} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="twitter" size={24} color="#1DA1F2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="linkedin" size={24} color="#0A66C2" />
            </TouchableOpacity>
          </Animated.View>

          <Text style={styles.signUpText}>
            Already have an account?{" "}
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.signUpLink}>Log In</Text>
            </TouchableOpacity>
          </Text>
        </Animated.View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Success!</Text>
            <Text style={styles.modalMessage}>You have successfully registered. Please log in to continue.</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate("Login");
              }}
            >
              <Text style={styles.modalButtonText}>Go to Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 40,
  },
  headerCurve: {
    marginTop: 30,
    width: "105%",
    backgroundColor: "transparent",
    paddingVertical: 40,
    alignItems: "center",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "bold",
    letterSpacing: 1,
    textAlign: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: "#fff",
    marginTop: -25,
    borderRadius: 30,
    padding: 30,
    width: "100%",
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  description: {
    textAlign: "center",
    color: "#555",
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 22,
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#f9f9f9",
    fontFamily: 'Roboto',
    elevation: 1,
  },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  genderButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 25,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  selectedButton: {
    backgroundColor: "#7d1cee",
  },
  genderText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "bold",
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 15,
  },
  loginButton: {
    backgroundColor: "#7d1cee",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 25,
    elevation: 5,
    shadowColor: "#6200EA",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  signUpText: {
    textAlign: "center",
    color: "#555",
    fontSize: 17,
    marginTop: 10,
  },
  signUpLink: {
    color: "#6200EA",
    fontWeight: "bold",
    fontSize: 17,
    textDecorationLine: "underline",
  },
  socialIconsRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 20,
  },
  socialIcon: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 50,
    elevation: 3,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
  },

  /* Modal styles */
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7d1cee',
  },
  modalMessage: {
    fontSize: 18,
    marginTop: 10,
    color: '#555',
  },
  modalButton: {
    backgroundColor: 'rgba(125, 28, 237, 0.2)', // Slightly increased opacity for better visibility
    paddingVertical: 12, // Reduced padding for a sleeker look
    paddingHorizontal: 20, // Balanced padding for a symmetrical design
    borderRadius: 50, // Fully rounded edges for smooth, elegant design
    width: '80%', // Width adjusted for balance
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10, // Refined elevation for subtle floating effect
    borderColor: '#7d1cee', // Purple border to match theme
    borderWidth: 2, // Thin border for a delicate feel
    shadowColor: '#7d1cee', // Glowing purple shadow
    shadowOffset: { width: 0, height: 6 }, // Slightly reduced shadow for balanced appearance
    shadowOpacity: 0.7, // Moderate shadow intensity for soft glow
    shadowRadius: 12, // Soft radius for a gentle glow
    transform: [{ scale: 1 }],
    transition: 'all 0.3s ease-out', // Smooth transition on press
    marginTop: 20, // Light margin for balance
    backgroundImage: 'none', // Clean, transparent background
    backgroundClip: 'padding-box', // Ensures transparent background with the border
    boxShadow: '0 6px 15px rgba(125, 28, 237, 0.5)', // Balanced shadow with soft glow
    hover: {
      backgroundColor: 'rgba(104, 34, 162, 0.5)', // Balanced hover color with subtle purple
      boxShadow: '0 0 25px rgba(125, 28, 237, 0.7)', // Glowing effect on hover
      transform: 'scale(1.05)', // Slight scale-up effect for interaction
      transition: 'all 0.3s ease-in-out', // Smooth hover transition
    },
    animation: 'pulse 2s infinite', // Soft pulse animation for a natural glow
  },
  modalButtonText: {
    color: '#ffffff', // White text color for better contrast
    fontSize: 19, // Balanced font size for readability
    fontWeight: 'bold', // Bold text for presence
    backgroundClip: 'text', // Gradient applied to text
    WebkitBackgroundClip: 'text', // Web compatibility for background gradient
    backgroundImage: 'linear-gradient(45deg, #7d1cee, #6822a2)', // Gradient from purple to dark purple
    textShadow: '0px 0px 8px rgba(125, 28, 237, 0.7)', // Softer glowing text shadow for a magical feel
    letterSpacing: 1.2, // Balanced letter spacing for a modern look
  }
  
  
});
