import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const messages = [
  { id: "1", text: "Waa maxay xaalka?", sender: "other", time: "12:30 PM" },
  { id: "2", text: "Waan wanaagsanahay. Adigu?", sender: "me", time: "12:31 PM" },
  { id: "3", text: "Alxamdulillah, maalin wanaagsan.", sender: "other", time: "12:32 PM" },
  { id: "4", text: "Mahadsanid! Waan kuu soo wacayaa caawa.", sender: "me", time: "12:33 PM" },
  { id: "unread", text: "Unread Messages" }, // Separator for unread messages
  { id: "5", text: "Haye, waan sugayaa wicitaankaaga!", sender: "other", time: "12:34 PM" },
];

export default function ChatScreen() {
  const [chatMessages, setChatMessages] = useState(messages);
  const [inputText, setInputText] = useState("");

  const sendMessage = () => {
    if (inputText.trim() === "") return;

    const newMessage = {
      id: `${chatMessages.length + 1}`,
      text: inputText,
      sender: "me",
      time: "12:35 PM", // Replace with dynamic time logic
    };
    setChatMessages([...chatMessages, newMessage]);
    setInputText("");
  };

  const renderMessage = ({ item }) => {
    if (item.id === "unread") {
      return <Text style={styles.unreadSeparator}>{item.text}</Text>;
    }

    return (
      <View
        style={[
          styles.messageContainer,
          item.sender === "me" ? styles.sentMessage : styles.receivedMessage,
        ]}
      >
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.timestamp}>{item.time}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Image
          source={require("../assets/Mohamed.jpg")}
          style={styles.profileImage}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Ayaan Maxamed</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="call-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="videocam-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Chat */}
      <FlatList
        data={chatMessages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatContainer}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true} // Ensures compatibility with nested ScrollView
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity>
          <Ionicons name="happy-outline" size={28} color="#555" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Fariin qor..."
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity>
          <Ionicons name="image-outline" size={28} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity onPress={sendMessage}>
          <Ionicons name="send-outline" size={28} color="#6A00F4" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },
  header: {
    marginTop: 37,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#9322bd",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 10,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  headerStatus: {
    color: "#e6e6e6",
    fontSize: 14,
  },
  headerIcon: {
    marginLeft: 15,
  },
  chatContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  messageContainer: {
    maxWidth: "75%",
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
  },
  sentMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#9322bd",
    borderRadius: 18,
  },
  receivedMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 18,
  },
  messageText: {
    fontSize: 16,
    color: "#333",
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
    textAlign: "right",
    marginTop: 5,
  },
  unreadSeparator: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginVertical: 10,
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    marginBottom: 90,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    fontSize: 16,
  },
});
