import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';

const { width } = Dimensions.get('window');

interface MoreLoginScreenProps {
  navigation: any;
}

const MoreLoginScreen: React.FC<MoreLoginScreenProps> = ({ navigation }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#9055FA', '#ED7FF0', '#FFA475']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        {/* Logo (Placeholder since strict Image asset path isn't guaranteed, using generic or just Text if fails, but trying standard asset structure) */}
        <Image
          source={require('../../../assets/image1.png')} // Using generic asset placeholder as per instructions
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Connect with Phone */}
        <TouchableOpacity
          style={styles.connectButton}
          onPress={() => navigation.navigate('PhoneBinding')}
        >
          <View style={styles.phoneIconCircle}>
            <Ionicons name="call" size={16} color="white" />
          </View>
          <Text style={styles.connectText}>Connect With Phone</Text>
        </TouchableOpacity>

        {/* Separator */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>More Login Methods</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* More Login Methods - Mocking Google/Social icons */}
        <View style={styles.socialContainer}>
          {/* Google - Treats as Email Flow per user request */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => navigation.navigate('SignUp')} // Navigates to Email/Password Flow
          >
            <Ionicons name="logo-google" size={24} color="white" />
          </TouchableOpacity>

          {/* Facebook - Simulated Login */}
          <TouchableOpacity
            style={[styles.socialButton, { marginLeft: 20 }]}
            onPress={() => alert('Facebook Login Simulated: Redirecting to Home...')}
          >
            <Ionicons name="logo-facebook" size={24} color="white" />
          </TouchableOpacity>
        </View>

      </View>

      {/* Terms and Privacy */}
      <View style={styles.footer}>
        <View style={styles.checkboxContainer}>
          <Checkbox
            value={isChecked}
            onValueChange={setIsChecked}
            color={isChecked ? '#9333EA' : undefined}
            style={styles.checkbox}
          />
          <Text style={styles.footerText}>
            By using WorldLive, you agree to the{' '}
            <Text style={styles.link}>WorldLive Live Terms Of Services</Text>
            {' '}And{' '}
            <Text style={styles.link}>Privacy Policy</Text>
          </Text>
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logo: {
    width: 200,
    height: 100,
    marginBottom: 32,
  },
  connectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  phoneIconCircle: {
    width: 24,
    height: 24,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  connectText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  separatorText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginHorizontal: 16,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  checkbox: {
    marginRight: 8,
    marginTop: 2,
    width: 16,
    height: 16,
    borderRadius: 4,
    borderColor: 'white',
  },
  footerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
  },
  link: {
    textDecorationLine: 'underline',
    color: 'white',
  },
});

export default MoreLoginScreen;
