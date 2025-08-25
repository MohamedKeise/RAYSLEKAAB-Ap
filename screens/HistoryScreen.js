import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, TextInput, TouchableOpacity, FlatList, Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/Config";

export default function HistoryScreen() {
  const navigation = useNavigation();
  const [history, setHistory] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "bookings"));
        const orders = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setHistory(orders);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    };

    fetchHistory();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "bookings", orderToDelete.id)); // Delete from Firestore
      setHistory(history.filter((order) => order.id !== orderToDelete.id)); // Update state
      setIsModalVisible(false);
    } catch (error) {
      console.error("Error deleting order:", error);
      setIsModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={30} color="#fff" />
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Icon name="search" size={24} color="#fff" />
          <TextInput style={styles.searchInput} placeholder="Search history..." placeholderTextColor="#999" />
        </View>
      </View>

      {/* Booking History List */}
      {history.length > 0 ? (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <Text style={styles.barberName}>{item.barberName || "Unknown Barber"}</Text>
              <Text style={styles.dateTime}>
                {item.date && item.date !== "--" ? `${item.date} at ${item.time}` : `Time: ${item.time}`}
              </Text>
              <Text style={styles.services}>Services: {item.services ? item.services.join(", ") : "Not specified"}</Text>
              <Text style={styles.payment}>Paid via {item.paymentMethod || "Unknown"}</Text>
              <Text style={styles.total}>Total: ${item.total || 0}</Text>

              {/* Delete Button */}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => {
                  setOrderToDelete(item); 
                  setIsModalVisible(true); 
                }}
              >
                <Icon name="trash-bin-outline" size={24} color="#E74C3C" />
              </TouchableOpacity>
            </View>
          )}
        />
      ) : (
        <View style={styles.content}>
          <Icon name="document-outline" size={100} color="#8615cd" />
          <Text style={styles.emptyMessage}>No booking history found</Text>
        </View>
      )}

      {/* Confirmation Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Are you sure you want to delete this booking?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButton} onPress={handleDelete}>
                <Text style={styles.modalButtonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    marginTop: 40,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#8615cd",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#fff",
    elevation: 6,
    shadowColor: "#5c62d3",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderRadius: 10,
    transform: [{ scaleY: 1.1 }],
  },
  backButton: {
    marginRight: 15,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
    marginLeft: 20,
    shadowColor: "#5c62d3",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  emptyMessage: {
    marginTop: 20,
    fontSize: 18,
    color: "#8615cd",
    fontWeight: "600",
  },
  orderCard: {
    backgroundColor: "#fff",
    marginVertical: 10,
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    position: "relative",
    marginBottom: 20,
    transform: [{ scale: 1 }],
    animation: "cardBounce 0.3s ease-in-out",
  },
  deleteButton: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 30,
    elevation: 3,
  },
  barberName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  dateTime: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },
  services: {
    fontSize: 14,
    color: "#8615cd",
    marginTop: 5,
  },
  payment: {
    fontSize: 14,
    color: "#333",
    marginTop: 5,
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#27ae60",
    marginTop: 5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Slightly darker transparent background for effect
  },
  modalContainer: {
    backgroundColor: "#fff", // Keep the modal's container white for contrast
    padding: 30,
    borderRadius: 15, // More rounded corners
    width: "85%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8, // Increased elevation for stronger shadow effect
    opacity: 0.95, // A slight transparent feel
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center", // Center the title for better readability
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  modalButton: {
    backgroundColor: "#8615cd",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12, // More rounded buttons
    marginHorizontal: 5,
    elevation: 3,
    opacity: 0.85, // Slight opacity for button press effect
  },
  modalButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500", // A little bolder text for emphasis
  },
});
