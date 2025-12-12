import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface AuthenticationPageProps {
  navigation: any;
}

const AuthenticationPage: React.FC<AuthenticationPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const authOptions = [
    {
      id: 'face',
      icon: (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <Path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V9H21ZM3 9V7L9 7.5V9H3ZM12 7.5C9.5 7.5 7.5 9.5 7.5 12C7.5 14.5 9.5 16.5 12 16.5C14.5 16.5 16.5 14.5 16.5 12C16.5 9.5 14.5 7.5 12 7.5ZM12 9C13.4 9 14.5 10.1 14.5 11.5C14.5 12.9 13.4 14 12 14C10.6 14 9.5 12.9 9.5 11.5C9.5 10.1 10.6 9 12 9ZM6.5 10.5C5.7 10.5 5 11.2 5 12C5 12.8 5.7 13.5 6.5 13.5C7.3 13.5 8 12.8 8 12C8 11.2 7.3 10.5 6.5 10.5ZM17.5 10.5C16.7 10.5 16 11.2 16 12C16 12.8 16.7 13.5 17.5 13.5C18.3 13.5 19 12.8 19 12C19 11.2 18.3 10.5 17.5 10.5Z" fill="white" />
        </Svg>
      ),
      title: "Face Authentication",
      description: "Please complete real person...",
      buttonText: "Go",
      onPress: () => { }
    },
    {
      id: 'phone',
      icon: (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <Path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="white" />
          <Path d="M15 2L13 4H11L9 2H7L9 4H11L13 2H15Z" fill="white" />
        </Svg>
      ),
      title: "Bind a Phone",
      description: "Please bind mobile number...",
      buttonText: "Bind",
      onPress: () => navigation.navigate('PhoneBinding')
    },
    {
      id: 'agency',
      icon: (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <Path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
          <Path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" fill="none" />
          <Path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" fill="none" />
          <Circle cx="12" cy="7" r="2" fill="white" />
        </Svg>
      ),
      title: "Join Agency",
      description: "Please enter agency invite code",
      buttonText: "Join",
      onPress: () => navigation.navigate('JoinAgency')
    }
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LinearGradient
        colors={['#E8F5E8', '#F0E8FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Authentication</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>My Authentication</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoText}>
                To protect you and other account security. we recommend you to complete verification.
              </Text>
            </View>
            {/* Simplified Illustration Placeholder - keeping it clean for now */}
            <View style={styles.illustrationPlaceholder}>
              <View style={styles.illustrationIcon}>
                <Ionicons name="shield-checkmark" size={40} color="#60A5FA" />
              </View>
            </View>
          </View>
        </View>

        {/* Options List */}
        <View style={styles.optionsList}>
          {authOptions.map((option) => (
            <View key={option.id} style={styles.optionCard}>
              <LinearGradient
                colors={['#87CEEB', '#DDA0DD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.optionIconContainer}
              >
                {option.icon}
              </LinearGradient>

              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDesc}>{option.description}</Text>
              </View>

              <TouchableOpacity onPress={option.onPress}>
                <LinearGradient
                  colors={['#87CEEB', '#DDA0DD']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.optionButton}
                >
                  <Text style={styles.optionButtonText}>{option.buttonText}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  infoSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  infoTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },
  illustrationPlaceholder: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationIcon: {
    position: 'relative',
  },
  optionsList: {
    gap: 15,
  },
  optionCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  optionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 2,
  },
  optionDesc: {
    fontSize: 12,
    color: '#6B7280',
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  optionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default AuthenticationPage;
