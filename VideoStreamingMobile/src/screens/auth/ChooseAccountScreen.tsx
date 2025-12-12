import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

interface ChooseAccountScreenProps {
  navigation: any;
}

const ChooseAccountScreen: React.FC<ChooseAccountScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#9055FA', '#ED7FF0', '#FFA475']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        entering={FadeInUp.delay(200).duration(500)}
        style={styles.card}
      >
        <Text style={styles.title}>Choose an account</Text>
        <Text style={styles.subtitle}>
          to continue to <Text style={styles.highlight}>WorldLive</Text>
        </Text>

        <TouchableOpacity
          style={styles.accountButton}
          onPress={async () => {
            // Simulate backend login by saving token
            await AsyncStorage.setItem('auth_token', 'mock_google_token_123');
            await AsyncStorage.setItem('user', JSON.stringify({
              id: '1001',
              nickname: 'John Deo',
              email: 'johndeo0252@gmail.com',
              avatar: 'https://via.placeholder.com/150'
            }));
            navigation.replace('MainTabs');
          }}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>r</Text>
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.name}>John Deo</Text>
            <Text style={styles.email}>johndeo0252@gmail.com</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.accountButton}
          onPress={() => navigation.navigate('SignIn')} // Or appropriate "Add Account" flow
        >
          <View style={[styles.avatar, { backgroundColor: '#F3E8FF' }]}>
            <Ionicons name="person-add" size={20} color="#9333EA" />
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.name}>Add another account</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.disclaimer}>
          To continue, Google will share your name, email address, and profile picture with{' '}
          <Text style={styles.link}>WorldLive</Text>. Before using this app, review its{' '}
          <Text style={styles.link}>privacy policy</Text> and{' '}
          <Text style={styles.link}>terms of service</Text>.
        </Text>

      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 32,
    width: '100%',
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'black',
    marginBottom: 32,
  },
  highlight: {
    color: '#9333EA',
    fontWeight: '600',
  },
  accountButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
    // backgroundColor: '#F9FAFB', // Optional hover state styling
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9333EA',
  },
  accountInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },
  email: {
    fontSize: 14,
    color: '#4B5563',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 24,
  },
  disclaimer: {
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 18,
  },
  link: {
    color: '#9333EA',
    textDecorationLine: 'underline',
  },
});

export default ChooseAccountScreen;
