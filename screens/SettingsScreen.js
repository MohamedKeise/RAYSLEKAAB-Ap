import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import { Divider } from 'react-native-elements';

const translations = {
  English: {
    settings: "Settings",
    general: "General",
    enableNotifications: "Enable Notifications",
    darkMode: "Dark Mode",
    appointments: "Appointments",
    autoConfirmAppointments: "Auto-confirm Appointments",
    showAvailability: "Show Availability",
    allowWalkIns: "Allow Walk-ins",
    preBookingTime: "Pre-booking Time",
    preferences: "Preferences",
    enableSound: "Enable Sound",
    language: "Language",
    fontSize: "Font Size",
    business: "Business",
    businessHours: "Business Hours",
    paymentPreference: "Payment Preference",
    manageAccount: "Manage Account",
    saveChanges: "Save Changes",
    theme: "Theme",
    notificationSettings: "Notification Settings",
    privacySettings: "Privacy Settings",
    resetPassword: "Reset Password"
  },
  Somali: {
    settings: "Dejinta",
    general: "Guud",
    enableNotifications: "Ogeysiisyada Fur",
    darkMode: "Habka Madoow",
    appointments: "Ballamaha",
    autoConfirmAppointments: "Xaqiiji Ballamaha Si Toos Ah",
    showAvailability: "Muuji Helitaanka",
    allowWalkIns: "Ogolaanshaha Soo Dhaweynta",
    preBookingTime: "Waqtiga Horudhaca",
    preferences: "Doorbidyo",
    enableSound: "Dhawaaqa Fur",
    language: "Luqadda",
    fontSize: "Cabbirka Farta",
    business: "Ganacsiga",
    businessHours: "Saacadaha Shaqada",
    paymentPreference: "Habka Bixinta",
    manageAccount: "Maamul Akoonka",
    saveChanges: "Kaydi Isbeddelada",
    theme: "Mawduuca",
    notificationSettings: "Dejinta Ogeysiisyada",
    privacySettings: "Dejinta Asturnaanta",
    resetPassword: "Dib u dejinta Erayga Sirta"
  }
};

const SettingsScreen = ({ navigation }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoConfirmAppointments, setAutoConfirmAppointments] = useState(false);
  const [showAvailability, setShowAvailability] = useState(true);
  const [allowWalkIns, setAllowWalkIns] = useState(false);
  const [preBookingTime, setPreBookingTime] = useState(30);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState("English");
  const [fontSize, setFontSize] = useState(16);
  const [businessHours, setBusinessHours] = useState("9:00 AM - 9:00 PM");
  const [paymentPreference, setPaymentPreference] = useState("Cash & Card");

  const t = translations[language];

  const handleSaveChanges = () => {
    // Here you would typically save the settings to a database, async storage, or similar.
    // No popup, just navigating back to the profile screen after saving.

    navigation.goBack(); // Navigate back to ProfileScreen after save
  };

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={darkMode ? "#fff" : "#000"} />
        </TouchableOpacity>
        <Text style={[styles.header, darkMode && styles.darkText]}>{t.settings}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* General Settings */}
        <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>{t.general}</Text>
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.enableNotifications}</Text>
          <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.darkMode}</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
        <Divider style={styles.divider} />

        {/* Appointment Settings */}
        <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>{t.appointments}</Text>
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.autoConfirmAppointments}</Text>
          <Switch value={autoConfirmAppointments} onValueChange={setAutoConfirmAppointments} />
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.showAvailability}</Text>
          <Switch value={showAvailability} onValueChange={setShowAvailability} />
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.allowWalkIns}</Text>
          <Switch value={allowWalkIns} onValueChange={setAllowWalkIns} />
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.preBookingTime}</Text>
          <Slider
            style={styles.slider}
            minimumValue={15}
            maximumValue={60}
            step={5}
            value={preBookingTime}
            onValueChange={setPreBookingTime}
          />
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{preBookingTime} minutes</Text>
        </View>
        <Divider style={styles.divider} />

        {/* Preferences */}
        <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>{t.preferences}</Text>
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.enableSound}</Text>
          <Switch value={soundEnabled} onValueChange={setSoundEnabled} />
        </View>
        <Divider style={styles.divider} />

        {/* Language Settings */}
        <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>{t.language}</Text>
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{language}</Text>
          <Picker selectedValue={language} onValueChange={setLanguage} style={styles.picker}>
            <Picker.Item label="English" value="English" />
            <Picker.Item label="Somali" value="Somali" />
          </Picker>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.fontSize}</Text>
          <Slider
            style={styles.slider}
            minimumValue={12}
            maximumValue={24}
            step={1}
            value={fontSize}
            onValueChange={setFontSize}
          />
        </View>
        <Divider style={styles.divider} />

        {/* Business Settings */}
        <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>{t.business}</Text>
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.businessHours}</Text>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{businessHours}</Text>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.settingRow}>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{t.paymentPreference}</Text>
          <Text style={[styles.settingText, darkMode && styles.darkText]}>{paymentPreference}</Text>
        </View>
        <Divider style={styles.divider} />

        {/* Save Changes Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
          <Text style={styles.saveButtonText}>{t.saveChanges}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  darkContainer: { backgroundColor: '#121212' },
  headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 15, backgroundColor: '#fffff', padding: 10, borderRadius: 10 },
  header: { fontSize: 24, fontWeight: 'bold', marginLeft: 10, color: '#9322bd' },
  darkText: { color: '#fff' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 10, color: '#9322bd' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  settingText: { fontSize: 16, color: '#444' },
  divider: { marginVertical: 10 },
  slider: { flex: 1, marginHorizontal: 10 },
  saveButton: { backgroundColor: '#9322bd', padding: 10, borderRadius: 5, marginTop: 20 },
  saveButtonText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  picker: { width: 150, height: 40 }
});

export default SettingsScreen;
