import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from "react-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { auth, signInWithEmailAndPassword } from "../firebase/Config"; // Import Firebase config and signIn function

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [saveMe, setSaveMe] = useState(false);

  const handleLogin = async () => {
    if (username && password) {
      try {
        await signInWithEmailAndPassword(auth, username, password); // Use the imported signInWithEmailAndPassword
        navigation.replace("AppTabs");  // Navigate on success
      } catch (error) {
        alert(error.message);  // Handle errors
      }
    } else {
      alert("Please enter both username and password");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Curve */}
      <View style={styles.headerCurve}>
        <Text style={styles.headerTitle}>Log In</Text>
      </View>

      {/* Login Card */}
      <View style={styles.card}>
        <Text style={styles.description}>
          Login to your account to access all the features in Barber Shop
        </Text>

        {/* Email/Phone Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter Email / Phone Number"
          value={username}
          onChangeText={setUsername}
        />

        {/* Password Input */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Enter Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <MaterialIcons
            name="visibility-off"
            size={24}
            color="#ccc"
            style={styles.eyeIcon}
          />
        </View>

        {/* Options Row */}
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <Switch value={saveMe} onValueChange={setSaveMe} />
            <Text style={styles.saveMeText}>Save Me</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>Or Sign in with</Text>
          <View style={styles.divider} />
        </View>

        {/* Social Icons */}
        <View style={styles.socialIconsRow}>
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
        </View>

        {/* Sign Up */}
        <Text style={styles.signUpText}>
          Don't have an account?{" "}
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.signUpLink}>Sign Up</Text>
          </TouchableOpacity>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  headerCurve: {
    width: "100%",
    backgroundColor: "#7d1cee",
    paddingVertical: 40,
    marginTop: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    marginTop: -25,
    borderRadius: 30,
    padding: 25,
    width: "99%",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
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
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 15,
    color: "#333",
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
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  rowCenter: {
    flexDirection: "row",
    alignItems: "center",
  },
  saveMeText: {
    color: "#444",
    fontSize: 15,
    marginLeft: 5,
  },
  forgotPassword: {
    color: "#8915ca",
    fontSize: 15,
    fontWeight: "bold",
  },
  loginButton: {
    backgroundColor: "#7d1cee",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 25,
    elevation: 5,
    shadowColor: "#6200EA",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd",
  },
  dividerText: {
    marginHorizontal: 15,
    color: "#555",
    fontSize: 15,
  },
  socialIconsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
  },
  socialIcon: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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
});
