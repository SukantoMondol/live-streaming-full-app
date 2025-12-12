import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, StatusBar, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import authService from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface VerifyScreenProps {
  navigation: any;
  route: any;
}

const VerifyScreen: React.FC<VerifyScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  // Changed to 4 digits to match user design requirement
  const [code, setCode] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<TextInput | null>>([]);

  // Extract params
  const { type, target, password } = route.params || {};
  const displayTarget = target || route.params?.phone || '';

  const onNext = async () => {
    const otp = code.join('');
    if (otp.length !== 4) {
      Alert.alert('Error', 'Please enter the complete 4-digit code');
      return;
    }

    setLoading(true);
    try {
      // Mock verification or call service
      // await authService.verifyOTP(displayTarget, otp);

      console.log(`Verifying ${type} for ${displayTarget} with OTP ${otp}`);

      Alert.alert('Success', 'Verified successfully!', [
        {
          text: 'OK',
          onPress: () => {
            // Both flows now go to CompleteProfile as per strict user request
            // Phone Flow: Phone -> Verify -> CompleteProfile
            // Email Flow: Email/Pass -> Verify -> CompleteProfile
            navigation.navigate('CompleteProfile', {
              type,
              target: displayTarget,
              password // Pass password if from email flow
            });
          },
        },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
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

      {navigation.canGoBack() && (
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
      )}

      <View style={styles.contentContainer}>
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.titleContainer}>
          <Text style={styles.title}>Verify</Text>
          <Text style={styles.subtitle}>Please enter the 4-digit code sent to your {type === 'email' ? 'email' : 'number'}</Text>
        </Animated.View>

        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => inputs.current[index] = ref}
              style={styles.otpInput}
              value={digit}
              onChangeText={(text) => handleCodeChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={onNext}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#9333EA" />
          ) : (
            <Text style={styles.submitButtonText}>Submit</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.resendButton}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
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
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 40,
  },
  otpInput: {
    width: 64,
    height: 64,
    backgroundColor: 'white',
    borderRadius: 32,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  submitButton: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 20,
  },
  submitButtonText: {
    color: '#9333EA',
    fontSize: 18,
    fontWeight: '600',
  },
  resendButton: {
    alignItems: 'center',
  },
  resendText: {
    color: 'white',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
});

export default VerifyScreen;
