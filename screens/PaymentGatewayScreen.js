import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Animated,
} from 'react-native';





const PaymentScreen = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  const [buttonScale] = useState(new Animated.Value(1));

  const closeModal = () => {
    setSelectedPayment(null);
    setCardDetails({
      cardNumber: '',
      cardName: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
    });
  };

  const handlePaymentSubmission = () => {
    Animated.spring(buttonScale, {
      toValue: 0.95,
      friction: 2,
      tension: 100,
      useNativeDriver: true,
    }).start(() => {
      if (selectedPayment === 'dahabplus' || selectedPayment === 'waaficard') {
        alert('Payment Submitted Successfully!');
      } else {
        alert('Follow the instructions to complete payment.');
      }
      closeModal();
    });
  };

  const renderModalContent = () => {
    if (selectedPayment === 'dahabplus' || selectedPayment === 'waaficard') {
      return (
        <CardDetailsForm
          selectedPayment={selectedPayment}
          cardDetails={cardDetails}
          setCardDetails={setCardDetails}
          buttonScale={buttonScale}
          handlePaymentSubmission={handlePaymentSubmission}
        />
      );
    }

    if (selectedPayment === 'zaad' || selectedPayment === 'edahab') {
      return (
        <PaymentInstructions
          selectedPayment={selectedPayment}
        />
      );
    }

    return null;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Select Payment Method</Text>
      <View style={styles.cardsContainer}>
        <TouchableOpacity
          style={[styles.card, styles.cardHoverEffect]}
          onPress={() => setSelectedPayment('zaad')}
        >
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/zaad.png')} style={styles.cardImage} />
          <Text style={styles.cardText}>Zaad</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardHoverEffect]}
          onPress={() => setSelectedPayment('edahab')}
        >
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/edahab.png')} style={styles.cardImage} />
          <Text style={styles.cardText}>Edahab</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardHoverEffect]}
          onPress={() => setSelectedPayment('dahabplus')}
        >
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/dahabplus.png')} style={styles.cardImage} />
          <Text style={styles.cardText}>DahabPlus</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardHoverEffect]}
          onPress={() => setSelectedPayment('waaficard')}
        >
          <Image source={require('C:/ReactNative/RAYSLEKAAB/assets/waafi.png')} style={styles.cardImage} />
          <Text style={styles.cardText}>WaafiCard</Text>
        </TouchableOpacity>
      </View>

      <Modal transparent={true} visible={!!selectedPayment} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {renderModalContent()}
            <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const CardDetailsForm = ({ selectedPayment, cardDetails, setCardDetails, buttonScale, handlePaymentSubmission }) => {
  return (
    <>
      <Animated.Image
        source={require('C:/ReactNative/RAYSLEKAAB/assets/creditcard.png')}
        style={[styles.cardImageLarge, { transform: [{ scale: buttonScale }] }] }
      />
      <Text style={styles.modalTitle}>
        {selectedPayment === 'dahabplus' ? 'DahabPlus Payment' : 'WaafiCard Payment'}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Card Number"
        keyboardType="numeric"
        value={cardDetails.cardNumber}
        onChangeText={(text) => setCardDetails({ ...cardDetails, cardNumber: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Card Name"
        value={cardDetails.cardName}
        onChangeText={(text) => setCardDetails({ ...cardDetails, cardName: text })}
      />
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.thirdInput]}
          placeholder="MM"
          keyboardType="numeric"
          value={cardDetails.expiryMonth}
          onChangeText={(text) => setCardDetails({ ...cardDetails, expiryMonth: text })}
        />
        <TextInput
          style={[styles.input, styles.thirdInput]}
          placeholder="YY"
          keyboardType="numeric"
          value={cardDetails.expiryYear}
          onChangeText={(text) => setCardDetails({ ...cardDetails, expiryYear: text })}
        />
        <TextInput
          style={[styles.input, styles.thirdInput]}
          placeholder="CVV"
          keyboardType="numeric"
          secureTextEntry
          value={cardDetails.cvv}
          onChangeText={(text) => setCardDetails({ ...cardDetails, cvv: text })}
        />
      </View>
      <Animated.View style={[styles.payButton, { transform: [{ scale: buttonScale }] }]}>
        <TouchableOpacity onPress={handlePaymentSubmission}>
          <Text style={styles.payButtonText}>Submit</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
  
};

const PaymentInstructions = ({ selectedPayment }) => {
  return (
    <>
      <Text style={styles.modalTitle}>
        {selectedPayment === 'zaad' ? 'Zaad Payment Instructions' : 'Edahab Payment Instructions'}
      </Text>
      <Text style={styles.instructionText}>
        Dial the following code on your phone to complete the payment:
      </Text>
      <Text style={styles.instructionCode}>
        {selectedPayment === 'zaad'
          ? 'Shilling: *220*number*amount#\nDollar: *880*number*amount#'
          : 'Shilling: *220*number*amount#\nDollar: *880*number*amount#'}
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: 'transparent', // Set the background to transparent
    background: 'linear-gradient(45deg, #6c5ce7, #a29bfe)', // Gradient background
  },
  title: {
    fontSize: 26,
    fontFamily: 'Roboto-Bold',
    color: '#6d5de7',
    marginBottom: 30,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  cardImageLarge: {
    width: 280,
    height: 180,
    marginBottom: 0,
    resizeMode: 'contain',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 0,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '47%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 25,
    alignItems: 'center',
  },
  cardHoverEffect: {
    transform: [{ scale: 1.08 }],
    transition: 'transform 0.4s ease',
  },
  cardImage: {
    width: 90,
    height: 90,
    marginBottom: 15,
    borderRadius: 15,
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#d1c4e9',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Dark transparent background
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // Transparent modal background
    padding: 35,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#ffff',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
  },
  modalTitle: {
    fontSize: 25,
    fontFamily: 'Roboto-Bold',
    color: '#6c5ce7',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 20,
    fontSize: 16,
    marginBottom: 18,
    width: '110%',
    fontFamily: 'Roboto-Regular',
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  thirdInput: {
    width: '31%',
    marginRight: 13,
    height: 43,
  },
  payButton: {
    backgroundColor: '#6c5ce7',
    paddingVertical: 10,
    borderRadius: 30,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
    elevation: 10,
  },
  payButtonText: {
    color: 'white',
    fontSize: 22,
    fontFamily: 'Roboto-Bold',
    textTransform: 'uppercase',
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 12,
    backgroundColor: '#D1C4E9',
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#6c5ce7',
    fontWeight: 'bold',
    fontSize: 18,
  },
  instructionText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 15,
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
  instructionCode: {
    fontSize: 20,
    color: '#6c5ce7',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default PaymentScreen;
