import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, TextInput, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const faqData = [
  { id: '1', question: 'How do I make a booking?', answer: 'To make a booking, go to the booking section and select your preferred time slot.' },
  { id: '2', question: 'Can I cancel my booking?', answer: 'Yes, you can cancel your booking from the booking history section.' },
  { id: '3', question: 'How do I edit my profile?', answer: 'Navigate to the settings page to update your profile information.' },
  { id: '4', question: 'What payment methods do you accept?', answer: 'We accept Visa, MasterCard, and PayPal.' },
  { id: '5', question: 'Is my data secure?', answer: 'Yes, we use encryption to secure all personal and payment information.' },
  { id: '6', question: 'How do I contact customer support?', answer: 'You can reach our support team via the Help section in the app.' },
  { id: '7', question: 'Can I reschedule a booking?', answer: 'Yes, you can reschedule your booking by going to the booking history.' },
  { id: '8', question: 'Are there any service fees?', answer: 'Some services may include small convenience fees, which will be shown at checkout.' },
  { id: '9', question: 'Can I tip the service provider?', answer: 'Yes, you can tip directly through the app after service completion.' },
  { id: '10', question: 'How do I reset my password?', answer: 'Go to the login screen and click on "Forgot Password?" to reset it.' },
  { id: '11', question: 'What happens if my booking is not confirmed?', answer: 'If your booking is not confirmed within 30 minutes, it will be automatically canceled.' },
  { id: '12', question: 'Can I book multiple services at once?', answer: 'Yes, you can add multiple services to your booking request.' },
  { id: '13', question: 'Do you offer discounts?', answer: 'We occasionally offer discounts and promotions. Check the Promotions section for updates.' },
  { id: '14', question: 'How do I leave a review?', answer: 'You can leave a review after your service is completed in the booking history.' },
  { id: '15', question: 'Is there a referral program?', answer: 'Yes! You can invite friends and earn rewards when they book a service.' },
];


const FAQScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [heightAnim] = useState(new Animated.Value(0));
  const [titleOpacity] = useState(new Animated.Value(0));
  const [backButtonScale] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.timing(titleOpacity, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSearchChange = (text) => {
    setSearchText(text);
  };

  const handleExpandCollapse = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
    Animated.timing(heightAnim, {
      toValue: expandedIndex === index ? 0 : 100,
      duration: 500, // Smoother animation
      useNativeDriver: false,
    }).start();
  };

  const filteredFaqs = faqData.filter(faq => faq.question.toLowerCase().includes(searchText.toLowerCase()));

  const handleBackButtonPressIn = () => {
    Animated.spring(backButtonScale, {
      toValue: 0.9,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const handleBackButtonPressOut = () => {
    Animated.spring(backButtonScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <FlatList
      data={[{ key: 'header' }, ...filteredFaqs]}
      keyExtractor={(item, index) => item.key || item.id}
      ListHeaderComponent={
        <View style={styles.headerContainer}>
          <View style={styles.topSection}>
            <Animated.View style={{ transform: [{ scale: backButtonScale }] }}>
              <TouchableOpacity
                onPressIn={handleBackButtonPressIn}
                onPressOut={handleBackButtonPressOut}
                onPress={() => navigation.goBack()}
                style={styles.backButton}
              >
                <Ionicons name="arrow-back-circle" size={30} color="#fff" />
              </TouchableOpacity>
            </Animated.View>
            <Animated.Text style={[styles.header, { opacity: titleOpacity }]}>FAQs</Animated.Text>
          </View>
          <TextInput
            style={styles.searchBar}
            placeholder="Search FAQs"
            value={searchText}
            onChangeText={handleSearchChange}
          />
        </View>
      }
      renderItem={({ item, index }) => {
        if (item.key === 'header') return null;

        return (
          <View style={styles.faqItem}>
            <TouchableOpacity
              onPress={() => handleExpandCollapse(index)}
              style={[styles.questionContainer, expandedIndex === index && styles.questionContainerActive]}
            >
              <Text style={styles.question}>{item.question}</Text>
              <Ionicons
                name={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                size={24}
                color="#9c1df0"
              />
            </TouchableOpacity>
            {expandedIndex === index && (
              <Animated.View style={[styles.answerContainer, { height: heightAnim }]}>
                <Text style={styles.answer}>{item.answer}</Text>
              </Animated.View>
            )}
          </View>
        );
      }}
      ListFooterComponent={
        <View style={styles.footer}>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>Need Help?</Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 20,
    backgroundColor: '#8827eb',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 20,
    elevation: 5,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  backButton: {
    padding: 0,
  },
  header: {
    fontSize: 27,
    fontWeight: '700',
    color: '#fff',
    marginLeft: 20,
    flex: 1,
    textAlign: 'left',
  },
  searchBar: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#fff',
    marginTop: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  faqItem: {
    marginBottom: 16,
    marginHorizontal: 20,
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  questionContainerActive: {
    backgroundColor: '#f0f0f0',
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  answerContainer: {
    overflow: 'hidden',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  answer: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555',
    lineHeight: 24,
    fontStyle: 'italic',
    textAlign: 'justify',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  contactButton: {
    backgroundColor: '#9c1df0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FAQScreen;
