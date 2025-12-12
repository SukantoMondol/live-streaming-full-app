import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, StatusBar, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Rect, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface SignUpScreenProps {
  navigation: any;
}

import authService from '../../services/auth.service';

const SignUpScreen: React.FC<SignUpScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onNext = async () => {
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      // Simulate sending OTP to email or start verify flow
      // Currently using mock flow or existing service
      // await authService.sendEmailOTP(email); 

      // Navigate to Verify Screen passing email param
      navigation.navigate('Verify', { type: 'email', target: email, password });
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#9055FA', '#ED7FF0', '#FFA475']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Header Back Button */}
      {navigation.canGoBack() && (
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Content */}
          <View style={[styles.contentContainer, { paddingTop: insets.top + 60 }]}>
            <View style={styles.headerContainer}>
              <Text style={styles.helloText}>Sign Up</Text>
            </View>

            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons name="mail" size={20} color="#9CA3AF" style={{ marginRight: 10 }} />
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed" size={20} color="#9CA3AF" style={{ marginRight: 10 }} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons name={showPassword ? "eye" : "eye-off"} size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed" size={20} color="#9CA3AF" style={{ marginRight: 10 }} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm Password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>

            {/* Next Button */}
            <TouchableOpacity
              style={styles.nextButton}
              onPress={onNext}
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>

            {/* Terms */}
            <Text style={styles.termsText}>
              By using Worldlive, you agree to the{' '}
              <Text style={styles.linkText}>Terms Of Services</Text>
              {' '}And{' '}
              <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Background Vintage Phone Illustration (Keeping transparent/subtle as requested) */}
      <View style={styles.bgIllustration}>
        <Svg width="200" height="200" viewBox="0 0 200 200" style={{ opacity: 0.3 }}>
          <Rect x="50" y="100" width="100" height="60" rx="10" fill="white" fillOpacity="0.2" />
          <Circle cx="100" cy="130" r="20" stroke="white" strokeWidth="2" />
        </Svg>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    zIndex: 10,
    padding: 5,
  },
  contentContainer: {
    paddingHorizontal: 30,
    width: '100%',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  helloText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
  },
  inputWrapper: {
    gap: 16,
    marginBottom: 24,
  },
  inputContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    height: 60,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  nextButton: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 16,
    marginTop: 10,
  },
  nextButtonText: {
    color: '#9333EA',
    fontSize: 18,
    fontWeight: '600',
  },
  termsText: {
    textAlign: 'center',
    color: '#E9D5FF',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 40,
  },
  linkText: {
    textDecorationLine: 'underline',
    color: 'white',
  },
  bgIllustration: {
    position: 'absolute',
    bottom: 0,
    right: 20,
    zIndex: -1,
    opacity: 0.5,
  },
});

export default SignUpScreen;
