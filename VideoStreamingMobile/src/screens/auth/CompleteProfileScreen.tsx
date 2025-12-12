import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Dimensions, StatusBar, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import userService from '../../services/user.service';
import authService from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface CompleteProfileScreenProps {
  navigation: any;
}

const CompleteProfileScreen: React.FC<CompleteProfileScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState(''); // 'male' | 'female'
  const [invitationNumber, setInvitationNumber] = useState('');
  const [profilePic, setProfilePic] = useState<any>(require('../../../assets/user.jpg'));
  const [profilePicUri, setProfilePicUri] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfilePic({ uri: result.assets[0].uri });
      setProfilePicUri(result.assets[0].uri);
    }
  };

  const onNext = async () => {
    if (!username.trim()) {
      Alert.alert('Error', 'Please enter your username');
      return;
    }
    if (!age.trim()) {
      Alert.alert('Error', 'Please enter your age');
      return;
    }
    if (!gender) {
      Alert.alert('Error', 'Please select your gender');
      return;
    }

    setLoading(true);
    try {
      const user = await authService.getCurrentUser();
      if (user) {
        await userService.updateProfile(user.id, {
          nickname: username,
          age: parseInt(age),
          gender: gender as 'male' | 'female' | 'other' | undefined,
          avatar: profilePicUri || undefined,
        });

        Alert.alert('Success', 'Profile completed successfully!', [
          {
            text: 'OK',
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'MainTabs' }],
              });
            },
          },
        ]);
      }
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleGenderSelect = (selectedGender: string) => {
    setGender(selectedGender);
    // Simulate profile pic change based on gender like in web
    if (selectedGender === 'male' && !profilePicUri) {
      setProfilePic(require('../../../assets/image1.png'));
    } else if (selectedGender === 'female' && !profilePicUri) {
      setProfilePic(require('../../../assets/image2.png'));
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

      <View style={[styles.headerContainer, { paddingTop: insets.top + 10 }]}>
        {navigation.canGoBack() && (
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
        )}
        <Text style={styles.headerTitle}>Complete your profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Picture Upload */}
        <View style={styles.profilePicContainer}>
          <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
            <Image source={profilePic} style={styles.avatar} />
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={20} color="#374151" />
            </View>
          </TouchableOpacity>
          <Text style={styles.userIdText}>Tap to upload photo</Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="User name"
              placeholderTextColor="#9CA3AF"
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Age"
              placeholderTextColor="#9CA3AF"
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
        </View>

        {/* Gender Selection */}
        <View style={styles.genderSection}>
          <Text style={styles.sectionTitle}>What is your gender?</Text>
          <View style={styles.genderOptions}>
            {/* Male */}
            <TouchableOpacity
              style={[
                styles.genderCard,
                gender === 'male' && styles.genderCardSelected,
                gender === 'male' && { backgroundColor: '#3B82F6', borderColor: '#93C5FD' }
              ]}
              onPress={() => handleGenderSelect('male')}
            >
              <Image source={require('../../../assets/image1.png')} style={styles.genderAvatar} />
              <Text style={styles.genderLabel}>Male</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>Or</Text>

            {/* Female */}
            <TouchableOpacity
              style={[
                styles.genderCard,
                gender === 'female' && styles.genderCardSelected,
                gender === 'female' && { backgroundColor: '#EC4899', borderColor: '#FBCFE8' }
              ]}
              onPress={() => handleGenderSelect('female')}
            >
              <Image source={require('../../../assets/image2.png')} style={styles.genderAvatar} />
              <Text style={styles.genderLabel}>Female</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.descText}>
          Complete your profile to get started with the best experience
        </Text>

        {/* Invitation Number */}
        <View style={[styles.inputWrapper, { marginTop: 20 }]}>
          <TextInput
            style={styles.input}
            placeholder="Invitation Number (Optional)"
            placeholderTextColor="#9CA3AF"
            value={invitationNumber}
            onChangeText={setInvitationNumber}
          />
        </View>

        {/* Start Journey Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={onNext}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#9333EA" />
          ) : (
            <Text style={styles.startButtonText}>Start Journey</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    padding: 5,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  profilePicContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'white',
    position: 'relative',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'white',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userIdText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
  },
  formContainer: {
    gap: 16,
    marginBottom: 24,
  },
  inputWrapper: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  genderSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  genderOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  genderCard: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  genderCardSelected: {
    borderWidth: 4,
    transform: [{ scale: 1.05 }],
  },
  genderAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 4,
  },
  genderLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  orText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    fontWeight: '500',
  },
  descText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 10,
  },
  startButton: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginTop: 30,
  },
  startButtonText: {
    color: '#9333EA',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CompleteProfileScreen;
