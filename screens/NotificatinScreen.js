import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated, Easing, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const NotificationScreen = () => {
  const navigation = useNavigation();
  const scaleAnim = new Animated.Value(0);
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(30);
  const [notifications, setNotifications] = React.useState([
    { title: 'Appointment Confirmed', message: 'Your appointment with Barber Alex is confirmed for 2:00 PM today.', time: '15 min ago', category: 'Today', icon: 'checkmark-circle', read: false },
    { title: 'New Service Available!', message: 'Barber Jack now offers "Beard Grooming" service. Book now!', time: '1 hour ago', category: 'Today', icon: 'star', read: false },
    { title: 'Appointment Reminder', message: 'You have an appointment in 30 minutes with Barber Sarah.', time: '2 hours ago', category: 'Today', icon: 'alarm', read: false },
    { title: 'Special Offer! 20% Off', message: 'Get 20% off on your next haircut if you book within the next 24 hours!', time: 'Yesterday', category: 'Yesterday', icon: 'gift-outline', read: true },
    { title: 'Booking Confirmation', message: 'Your appointment with Barber Maria is booked for 3:00 PM tomorrow.', time: 'Yesterday', category: 'Yesterday', icon: 'calendar', read: false },
    { title: 'Booking Canceled', message: 'Your appointment with Barber Mike has been canceled due to unforeseen circumstances.', time: '1 day ago', category: 'Earlier', icon: 'remove-circle', read: true },
    { title: 'Free Beard Trim', message: 'Get a free beard trim when you book a full haircut with any barber this weekend!', time: '1 day ago', category: 'Earlier', icon: 'gift', read: false },
    { title: 'Appointment Rescheduled', message: 'Your appointment with Barber John is now at 4:00 PM tomorrow.', time: '2 days ago', category: 'Earlier', icon: 'repeat', read: false },
  ]);

  React.useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 800,
      easing: Easing.bounce,
      useNativeDriver: true,
    }).start();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1000,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, []);

  const groupedNotifications = notifications.reduce((acc, notification) => {
    if (!acc[notification.category]) acc[notification.category] = [];
    acc[notification.category].push(notification);
    return acc;
  }, {});

  const markAsRead = (index) => {
    const newNotifications = [...notifications];
    newNotifications[index].read = true;
    setNotifications(newNotifications);
  };

  const deleteNotification = (index) => {
    Alert.alert(
      'Delete Notification',
      'Are you sure you want to delete this notification?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: () => {
            // Create a new fade animation for the notification being deleted
            const fadeOutAnim = new Animated.Value(1);
            Animated.timing(fadeOutAnim, {
              toValue: 0,
              duration: 300,
              easing: Easing.ease,
              useNativeDriver: true,
            }).start(() => {
              // After the fade-out animation, delete the notification
              setNotifications((prevNotifications) => {
                const newNotifications = [...prevNotifications];
                newNotifications.splice(index, 1); // Delete the notification
                return newNotifications;
              });
            });
          },
        },
      ]
    );
  };

  const renderNotification = (notification, index) => {
    const notificationAnim = new Animated.Value(1); // Unique animation for each notification

    return (
      <Animated.View
        key={index}
        style={[
          styles.notificationCard,
          {
            opacity: notificationAnim, // Apply individual animation state
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim },
              { translateX: scaleAnim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) },
            ],
            backgroundColor: notification.read ? '#f9f9f9' : '#fff',
          },
        ]}>
        <TouchableOpacity onPress={() => markAsRead(index)} style={styles.notificationContent}>
          <View style={styles.iconContainer}>
            <Ionicons name={notification.icon} size={26} color="#fff" />
          </View>
          <View style={styles.textContainer}>
            <Text style={[styles.title, notification.read && { color: '#999' }]}>{notification.title}</Text>
            <Text style={[styles.message, notification.read && { color: '#999' }]}>{notification.message}</Text>
            <Text style={styles.time}>{notification.time}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteNotification(index)} style={styles.deleteButton}>
          <Ionicons name="trash" size={20} color="#ff0000" />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#6A0DAD" />
        </TouchableOpacity>
        <Text style={styles.header}>Notifications</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color="#6A0DAD" />
        </TouchableOpacity>
      </View>

      <Animated.View style={[styles.notificationHighlight, { opacity: fadeAnim }]}>
        <Text style={styles.highlightText}>
          {notifications.filter(notification => !notification.read).length} unread notifications
        </Text>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {Object.keys(groupedNotifications).map((category) => (
          <View key={category} style={styles.categoryContainer}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {groupedNotifications[category].map((notification, index) => renderNotification(notification, index))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f2fa',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    marginTop: 30,
    shadowColor: '#6A0DAD',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  backButton: {
    padding: 8,
  },
  menuButton: {
    padding: 8,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  notificationHighlight: {
    backgroundColor: '#e9d5f7',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#6A0DAD',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  highlightText: {
    fontSize: 18,
    color: '#6A0DAD',
    fontWeight: '600',
  },
  categoryContainer: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#6A0DAD',
    textTransform: 'uppercase',
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    position: 'relative',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#6A0DAD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#6A0DAD',
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  time: {
    fontSize: 12,
    color: '#888',
  },
  deleteButton: {
    padding: 8,
    position: 'absolute',
    right: 10,
    top: 14,
  },
});

export default NotificationScreen;
