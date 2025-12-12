import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, StyleSheet, Dimensions, Platform, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FooterBar from '../../components/FooterBar';
import liveService from '../../services/live.service';

const { width, height } = Dimensions.get('window');

interface LiveSetupPageProps {
  navigation: any;
}

const LiveSetupPage: React.FC<LiveSetupPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <ImageBackground
        source={require('../../../assets/proton.png')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* Close Button */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={[styles.closeButton, { top: insets.top + 10 }]}
        >
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>

        {/* Glass Overlay Card */}
        <View style={[styles.overlayCard, { marginTop: insets.top + 60 }]}>
          <BlurView intensity={20} tint="light" style={styles.blurContainer}>
            <View style={styles.cardContent}>
              {/* Profile Image & Edit */}
              <View style={styles.profileSection}>
                <View style={styles.imageWrapper}>
                  <Image
                    source={require('../../../assets/user.jpg')} // Using user.jpg as placeholder
                    style={styles.profileImage}
                  />
                </View>
                <TouchableOpacity style={styles.editButton}>
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>

              {/* Right Side Inputs */}
              <View style={styles.inputSection}>
                <TextInput
                  placeholder="Add a title to chat"
                  placeholderTextColor="rgba(255,255,255,0.7)"
                  value={title}
                  onChangeText={setTitle}
                  style={styles.titleInput}
                />

                <TouchableOpacity
                  onPress={() => setIsPublic(!isPublic)}
                  style={[
                    styles.publicButton,
                    isPublic ? styles.publicActive : styles.publicInactive
                  ]}
                >
                  <View style={styles.dotCircle}>
                    <Ionicons name="people" size={12} color="white" />
                  </View>
                  <Text style={styles.publicText}>Public</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.virtualHostText}>#Virtual Host</Text>
          </BlurView>
        </View>

        {/* Bottom UI Elements */}

        {/* Tool Icons */}
        <View style={styles.toolIconsContainer}>
          <TouchableOpacity style={[styles.toolIcon, { backgroundColor: '#3B82F6' }]}>
            <Ionicons name="videocam" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.toolIcon, { backgroundColor: '#EF4444' }]}>
            <Ionicons name="mic" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Start Live Button */}
        <View style={styles.liveButtonContainer}>
          <TouchableOpacity
            onPress={async () => {
              try {
                // Start stream via backend
                const userStr = await AsyncStorage.getItem('user');
                const user = userStr ? JSON.parse(userStr) : null;
                if (!user) {
                  alert('Please login first');
                  return;
                }

                const stream = await liveService.startStream(user.id, title || `${user.nickname}'s Stream`, 'SOLO');
                navigation.navigate('LiveStreaming', { stream });
              } catch (error: any) {
                alert('Failed to start stream: ' + (error.response?.data?.message || error.message));
              }
            }}
            activeOpacity={0.8}
            style={styles.liveButtonWrapper}
          >
            <LinearGradient
              colors={['#8B5CF6', '#EC4899']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.liveButton}
            >
              <Text style={styles.liveButtonText}>Live</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
          <FooterBar />
        </View>

      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  closeButton: {
    position: 'absolute',
    right: 20,
    width: 40,
    height: 40,
    backgroundColor: '#EF4444',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  overlayCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  blurContainer: {
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  cardContent: {
    flexDirection: 'row',
    gap: 16,
  },
  profileSection: {
    alignItems: 'center',
  },
  imageWrapper: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  editButton: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(75, 85, 99, 0.8)',
    borderRadius: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  inputSection: {
    flex: 1,
  },
  titleInput: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: 'white',
    fontSize: 14,
    marginBottom: 12,
  },
  publicButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  publicActive: {
    backgroundColor: 'rgba(251, 146, 60, 0.8)', // orange-400
  },
  publicInactive: {
    backgroundColor: 'rgba(75, 85, 99, 0.8)', // gray-600
  },
  dotCircle: {
    width: 20,
    height: 20,
    backgroundColor: '#22C55E', // green-500
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  publicText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  virtualHostText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 16,
  },
  toolIconsContainer: {
    position: 'absolute',
    bottom: 200, // Adjusted to sit above Live button
    alignSelf: 'center', // Centered properly
    flexDirection: 'row',
    gap: 16,
  },
  toolIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  liveButtonContainer: {
    position: 'absolute',
    bottom: 120, // Adjusted to avoid FooterBar
    alignSelf: 'center',
    width: width * 0.8,
  },
  liveButtonWrapper: {
    width: '100%',
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  liveButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LiveSetupPage;
