import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const barbers = [
  {
    id: "1",
    name: "Luxurious Cuts",
    location: "Hargeisa, Jigjiga Yar",
    distance: "1.5 km",
    rating: 4.9,
    reviews: 120,
    status: "Open Now",
    services: ["Haircut", "Beard Trim", "Facial"],
    image: require("../assets/images.jpg"),
  },
  {
    id: "2",
    name: "Elite Barber Shop",
    location: "Hargeisa, New Town",
    distance: "2.0 km",
    rating: 4.8,
    reviews: 150,
    status: "Open Now",
    services: ["Haircut", "Shaving", "Hair Wash"],
    image: require("../assets/barber1.jpg"),
  },
  {
    id: "3",
    name: "Gentlemen's Lounge",
    location: "Hargeisa, Hodan",
    distance: "3.2 km",
    rating: 4.7,
    reviews: 110,
    status: "Open Now",
    services: ["Beard Trim", "Haircut", "Massage"],
    image: require("../assets/barber.jpg"),
  },
  {
    id: "4",
    name: "Modern Cuts",
    location: "Hargeisa, City Center",
    distance: "1.8 km",
    rating: 4.5,
    reviews: 95,
    status: "Closed",
    services: ["Haircut", "Beard Trim"],
    image: require("../assets/images.jpg"),
  },
  {
    id: "5",
    name: "Classic Barber",
    location: "Hargeisa, Ayaha",
    distance: "4.5 km",
    rating: 4.6,
    reviews: 130,
    status: "Open Now",
    services: ["Haircut", "Hair Coloring"],
    image: require("../assets/images.jpg"),
  },
  {
    id: "6",
    name: "Seven Star Cuts",
    location: "Hargeisa, 150",
    distance: "2.8 km",
    rating: 4.5,
    reviews: 95,
    status: "Closed",
    services: ["Haircut", "Beard Trim"],
    image: require("../assets/images.jpg"),
  },
];

export default function BookingScreen({ navigation }) {
  const [selectedBarber, setSelectedBarber] = useState(null);

  const handleBookNow = (barber) => {
    setSelectedBarber(barber);
    navigation.navigate("Checkout", { barberName: barber.name });
  };

  const renderBarber = ({ item }) => (
    <View style={styles.barberCard}>
      <Image source={item.image} style={styles.barberImage} />
      <View style={styles.barberDetails}>
        <View style={styles.barberHeader}>
          <Text style={styles.barberName}>{item.name}</Text>
          <MaterialIcons name="favorite-border" size={24} color="#6200EE" />
        </View>
        <Text style={styles.barberLocation}>{item.location}</Text>
        <View style={styles.barberInfo}>
          <Text style={styles.barberRating}>⭐ {item.rating} ({item.reviews} reviews)</Text>
          <Text style={styles.barberDistance}>{item.distance}</Text>
        </View>
        <View style={styles.serviceBadges}>
          {item.services.map((service, index) => (
            <Text key={index} style={styles.serviceBadge}>{service}</Text>
          ))}
        </View>
        <Text style={styles.barberStatus}>
          {item.status === "Open Now" ? "🟢 " : "🔴 "}
          {item.status}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => handleBookNow(item)}
      >
        <Text style={styles.bookButtonText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/map.png")}
        style={styles.mapPlaceholder}
        resizeMode="cover"
      >
        <View style={styles.header}>
          <Ionicons name="arrow-back" size={24} color="#000" />
          <Text style={styles.currentLocation}>Hargeisa, Somaliland</Text>
          <Ionicons name="search" size={24} color="#000" />
        </View>
        <TextInput
          style={styles.searchInput}
          placeholder="Search barbers or locations"
          placeholderTextColor="#aaa"
        />
      </ImageBackground>

      {/* Discount Banner */}
      <View style={styles.discountBanner}>
        <Ionicons name="star-outline" size={24} color="#fff" style={styles.discountIcon} />
        <Text style={styles.discountText}>First Booking: 30% Discount!</Text>
        <Ionicons name="star-outline" size={24} color="#fff" style={styles.discountIcon} />
      </View>

      <FlatList
        data={barbers}
        renderItem={renderBarber}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.barberList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  mapPlaceholder: {
    height: 200,
    width: "100%",
    backgroundColor: "#E6E6E6",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  currentLocation: {
    fontSize: 16,
    color: "#000",
    fontWeight: "600",
  },
  searchInput: {
    margin: 16,
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    fontSize: 14,
    color: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  barberList: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  barberCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  barberImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  barberDetails: {
    flex: 1,
    marginLeft: 10,
  },
  barberHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  barberName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  barberLocation: {
    fontSize: 12,
    color: "#777",
    marginVertical: 4,
  },
  barberInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  barberRating: {
    fontSize: 12,
    color: "#555",
  },
  barberDistance: {
    fontSize: 12,
    color: "#555",
  },
  serviceBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 4,
  },
  serviceBadge: {
    backgroundColor: "#E6F0FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 10,
    color: "#333",
    marginRight: 6,
    marginBottom: 4,
  },
  barberStatus: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },
  bookButton: {
    backgroundColor: "rgba(98, 0, 238, 0.2)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#ffffff",
  },
  bookButtonText: {
    fontSize: 13,
    color: "#6200EE",
    fontWeight: "700",
  },
  discountBanner: {
    backgroundColor: "gold",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    color: "#000000",
  },
  discountText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
    marginHorizontal: 8,
  },
});
