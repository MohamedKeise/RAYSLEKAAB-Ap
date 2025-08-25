import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ProfileScreen({ navigation }) {
  const handleOpenCamera = () => {
    Alert.alert('Camera', 'Selfie camera accessed!');
  };

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  const handleMenuItemPress = (item) => {
    if (item.title === 'Logout') {
      handleLogout();
    } else if (item.title === 'My Profile') {
      navigation.navigate('EditProfile');
    } else if (item.title === 'Payment Methods') {
      navigation.navigate('PaymentGateway');
    } else if (item.title === 'About Us') {
      navigation.navigate('AboutUs'); // Navigate to About Us Screen
    }
       else if (item.title === 'Settings') {
    navigation.navigate('Settings'); // Navigate to About Us Screen
  }
      else if (item.title === 'Get Notification') {
    navigation.navigate('Notificatin'); // Navigate to About Us Screen
  }
  else if (item.title === 'Privacy Policy') {
    navigation.navigate('Privacy'); // Navigate to About Us Screen
  }

  else if (item.title === 'Faq') {
    navigation.navigate('Faq'); // Navigate to About Us Screen
  }
  };
  
  

  return (
    <ScrollView contentContainerStyle={styles.mainContainer}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.header} onPress={handleOpenCamera}>
          <Image
            source={require('../assets/Mohamed.jpg')}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>Mohamed Kayse</Text>
          <Text style={styles.profileEmail}>mohamedkayse752@gmail.com</Text>
        </TouchableOpacity>

        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} onPress={() => handleMenuItemPress(item)}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.menuText}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color="#aaa" style={styles.chevron} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const menuItems = [
  { title: 'My Profile', icon: 'person-outline', color: '#A348F5' },
  { title: 'Language', icon: 'language-outline', color: '#FF5C93' },
  { title: 'Payment Methods', icon: 'card-outline', color: '#FFA502' },
  { title: 'Favorite Saloon', icon: 'heart-outline', color: '#5AC8FA' },
  { title: 'Get Notification', icon: 'notifications-outline', color: '#20D994' },
  { title: 'Settings', icon: 'settings-outline', color: '#8E44AD' },
  { title: 'Faq', icon: 'help-circle-outline', color: '#E74C3C' },  
  { title: 'About Us', icon: 'information-circle-outline', color: '#3498DB' },
  { title: 'Privacy Policy', icon: 'document-text-outline', color: '#2ECC71' },
  { title: 'Logout', icon: 'exit-outline', color: '#E74C3C' },
];

const styles = StyleSheet.create({
  mainContainer: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom: 40,
  },
  container: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#8827eb',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#fff',
    marginTop: 20,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  profileEmail: {
    fontSize: 14,
    color: '#e0e0e0',
    marginTop: 5,
  },
  menu: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
    paddingHorizontal: 20,
    marginBottom: 23,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
  },
  menuText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  chevron: {
    marginRight: 10,
  },
});
