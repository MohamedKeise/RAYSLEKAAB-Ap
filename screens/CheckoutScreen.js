import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';  
import { db } from "../firebase/Config";  
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; 

const services = [
  { id: "1", name: "Haircut", price: 10 },
  { id: "2", name: "Beard Trim", price: 5 },
  { id: "3", name: "Facial", price: 15 },
  { id: "4", name: "Hair Wash", price: 7 },
  { id: "6", name: "Wedding package", price: 15 },
];

const paymentGateways = [
  { id: "zaad", name: "0633936074", icon: require("C:/ReactNative/RAYSLEKAAB/assets/zaad.png") },
  { id: "waafi", name: "500381", icon: require("C:/ReactNative/RAYSLEKAAB/assets/waafi.png") },
  { id: "edahab", name: "0659344466", icon: require("C:/ReactNative/RAYSLEKAAB/assets/edahab.png") },
  { id: "dahabplus", name: "344344", icon: require("C:/ReactNative/RAYSLEKAAB/assets/dahabplus.png") },
];

const CheckoutScreen = ({ navigation, route }) => {
  const { barberName } = route.params; 
  const [selectedServices, setSelectedServices] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState(paymentGateways[0].id);
  const [selectedDate, setSelectedDate] = useState(""); 
  const [selectedTime, setSelectedTime] = useState(""); 
  const [isTimePickerVisible, setTimePickerVisible] = useState(false);

  const toggleService = (service) => {
    if (selectedServices.some((s) => s.id === service.id)) {
      setSelectedServices(selectedServices.filter((s) => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, service) => total + service.price, 0);
  };

  const handleConfirmation = async () => {
    try {
      await addDoc(collection(db, "bookings"), {
        barberName: barberName, 
        services: selectedServices.map((service) => service.name), 
        total: calculateTotal(),
        paymentMethod: paymentMethod,
        date: selectedDate,
        time: selectedTime,
        createdAt: serverTimestamp(), 
      });

      navigation.navigate("AppTabs", {
        screen: "Booking",
        params: {
          total: calculateTotal(),
          services: selectedServices,
          paymentMethod,
          date: selectedDate,
          time: selectedTime,
        },
      });
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  const handleTimeSelection = (itemValue) => {
    setSelectedTime(itemValue);
    setTimePickerVisible(false); 
  };

  return (
    <FlatList
      ListHeaderComponent={
        <LinearGradient
          colors={['#ffffff', '#f9f9f9']}
          style={styles.container} 
        >
          <Text style={styles.barbershopName}>{barberName}</Text> 
          <Text style={styles.title}>Checkout</Text>
          <Text style={styles.subtitle}>Select Date</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="calendar" size={24} color="#6200EE" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Enter Date (DD/MM/YYYY)"
              value={selectedDate}
              onChangeText={setSelectedDate}
            />
          </View>

          <Text style={styles.subtitle}>Select Time</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="time" size={24} color="#6200EE" style={styles.timeIcon} />
            <TouchableOpacity
              style={styles.input}
              onPress={() => setTimePickerVisible(!isTimePickerVisible)}
            >
              <Text style={styles.timeText}>{selectedTime || "Select Time"}</Text>
            </TouchableOpacity>
          </View>

          {isTimePickerVisible && (
            <Picker
              selectedValue={selectedTime}
              style={styles.picker}
              onValueChange={handleTimeSelection}
            >
              {[...Array(24).keys()].map((hour) => (
                <Picker.Item
                  key={hour}
                  label={`${hour < 10 ? "0" : ""}${hour}:00`}
                  value={`${hour < 10 ? "0" : ""}${hour}:00`}
                />
              ))}
            </Picker>
          )}

          <Text style={styles.subtitle}>Select Services</Text>
        </LinearGradient>
      }
      data={services}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.serviceItem, selectedServices.some((s) => s.id === item.id) && styles.serviceItemSelected]}
          onPress={() => toggleService(item)}
        >
          <View style={styles.serviceDetails}>
            <Text style={styles.serviceName}>{item.name}</Text>
            <Text style={styles.servicePrice}>${item.price}</Text>
          </View>
          {selectedServices.some((s) => s.id === item.id) && (
            <Ionicons name="checkmark-circle" size={24} color="#6200EE" />
          )}
        </TouchableOpacity>
      )}
      ListFooterComponent={
        <View style={styles.footer}>
          <Text style={styles.subtitle}>Payment Method</Text>
          <View style={styles.paymentMethods}>
            {paymentGateways.map((gateway) => (
              <TouchableOpacity
                key={gateway.id}
                style={[styles.paymentMethod, paymentMethod === gateway.id && styles.paymentMethodSelected]}
                onPress={() => setPaymentMethod(gateway.id)}
              >
                <Image source={gateway.icon} style={styles.paymentIcon} />
                <Text style={styles.paymentText}>{gateway.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total:</Text>
            <Text style={styles.totalAmount}>${calculateTotal()}</Text>
          </View>

          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmation}>
            <Text style={styles.confirmButtonText}>Confirm Appointment</Text>
          </TouchableOpacity>
        </View>
      }
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  barbershopName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  icon: {
    position: "absolute",
    left: 10,
  },
  timeIcon: {
    position: "absolute",
    left: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    paddingLeft: 40,
    fontSize: 18,
    width: "100%",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6200EE",
    marginVertical: 15,
  },
  timeText: {
    fontSize: 18,
    color: "#333",
  },
  picker: {
    width: "100%",
    height: 150,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginTop: 5,
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  serviceItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  serviceItemSelected: {
    backgroundColor: "#E6F0FF",
  },
  serviceDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
  },
  serviceName: {
    fontSize: 18,
    color: "#333",
    fontWeight: "600",
  },
  servicePrice: {
    fontSize: 18,
    color: "#555",
  },
  paymentMethods: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  paymentMethod: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    width: "48%",
    marginBottom: 12,
  },
  paymentMethodSelected: {
    backgroundColor: "#E6F0FF",
  },
  paymentIcon: {
    width: 30,
    height: 30,
    marginRight: 10,
  },
  paymentText: {
    fontSize: 18,
    color: "#333",
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
  },
  totalText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6200EE",
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6200EE",
  },
  confirmButton: {
    backgroundColor: "#6200EE",
    padding: 15,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});

export default CheckoutScreen;
