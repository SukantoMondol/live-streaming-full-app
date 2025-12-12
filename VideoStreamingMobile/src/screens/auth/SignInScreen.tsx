import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, G, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface SignInScreenProps {
  navigation: any;
}

import authService from '../../services/auth.service';

const SignInScreen: React.FC<SignInScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onNext = async () => {
    if (!email || !password) {
      // Simple validation
      return;
    }

    setLoading(true);
    try {
      await authService.login(email, password);
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } catch (error: any) {
      // Show error (using Alert or simplified for now)
      console.error("Login failed", error);
      alert(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const onBack = () => {
    navigation.goBack();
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

      {/* Back Arrow */}
      {navigation.canGoBack() && (
        <TouchableOpacity
          onPress={onBack}
          style={[styles.backButton, { top: insets.top + 10 }]}
        >
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
      )}

      {/* Background Illustrations - simplified as opacity blocks */}
      <View style={styles.illustrationLaptop} />
      <View style={styles.illustrationPhone} />

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Sign in</Text>
        </View>

        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Mobile/Email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Fill in password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.rowBetween}>
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                {rememberMe && <Ionicons name="checkmark" size={12} color="#F59E0B" />}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={styles.signUpBtn}
            onPress={onNext}
            activeOpacity={0.8}
            disabled={loading}
          >
            <Text style={styles.signUpBtnText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text style={styles.termsText}>
            By using WorldLive, you agree to the{' '}
            <Text style={styles.linkText}>WorldLive Live Terms Of Services And Privacy Policy</Text>
          </Text>
        </View>

        {/* More Login Methods */}
        <View style={styles.moreLoginContainer}>
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>More Login Methods</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialButtonsRow}>
            {/* Google */}
            <TouchableOpacity style={styles.socialBtn}>
              <View style={styles.googleIconBg}>
                <Text style={styles.googleText}>G</Text>
              </View>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity style={[styles.socialBtn, styles.facebookBtn]}>
              <Text style={styles.facebookText}>f</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    padding: 8,
  },
  illustrationLaptop: {
    position: 'absolute',
    top: 100,
    right: 32,
    width: 96,
    height: 64,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  illustrationPhone: {
    position: 'absolute',
    bottom: 128,
    left: 32,
    width: 48,
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  formContainer: {
    gap: 24,
  },
  inputWrapper: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12, // Increased touch area
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#1F2937',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#F59E0B', // yellow-500
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: 'white'
  },
  rememberText: {
    color: 'white',
    fontSize: 14,
  },
  forgotText: {
    color: '#D1D5DB', // gray-300
    fontSize: 14,
  },
  signUpBtn: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  signUpBtnText: {
    color: '#9333EA', // purple-600
    fontSize: 18,
    fontWeight: '600',
  },
  termsText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  linkText: {
    textDecorationLine: 'underline',
  },
  moreLoginContainer: {
    marginTop: 48,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dividerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  socialButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
  },
  socialBtn: {
    width: 48,
    height: 48,
    backgroundColor: 'white',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  googleIconBg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    // Mock gradient for Google G
    backgroundColor: '#3B82F6',
  },
  googleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14
  },
  facebookBtn: {
    backgroundColor: '#2563EB', // blue-600
  },
  facebookText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default SignInScreen;
