import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface PhotoUploadPageProps {
  navigation: any;
}

const PhotoUploadPage: React.FC<PhotoUploadPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(0.5);

  useEffect(() => {
    scale.value = withSpring(1);
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const uploadOptions = [
    {
      id: 'upload-picture',
      label: 'Upload Picture',
      icon: 'image-outline',
      colors: ['#60A5FA', '#A78BFA'] as const, // Blue to Purple
    },
    {
      id: 'selfie-id',
      label: 'Selfie With your ID',
      icon: 'id-card-outline',
      colors: ['#A78BFA', '#F472B6'] as const, // Purple to Pink
    },
    {
      id: 'upload-video',
      label: 'Upload your Short video',
      icon: 'videocam-outline',
      colors: ['#F472B6', '#FBBF24'] as const, // Pink to Yellow
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E8F5E8', '#F0E8FF'] as const}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Authentication</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.content}>
        {/* Large Profile Icon */}
        <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
          <LinearGradient
            colors={['#FFD700', '#90EE90'] as const}
            style={styles.iconGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="shield-checkmark" size={60} color="#2D5016" />
          </LinearGradient>
        </Animated.View>

        <Animated.Text
          entering={FadeInUp.delay(200)}
          style={styles.instructionText}
        >
          Please upload a clear photo of yourself first
        </Animated.Text>

        {/* Upload Options Row */}
        <View style={styles.optionsRow}>
          {uploadOptions.map((option, index) => (
            <Animated.View
              key={option.id}
              entering={FadeInUp.delay(300 + index * 100)}
              style={styles.optionItem}
            >
              <LinearGradient
                colors={option.colors}
                style={styles.optionIconBg}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name={option.icon as any} size={28} color="white" />
              </LinearGradient>
              <Text style={styles.optionLabel}>{option.label}</Text>
            </Animated.View>
          ))}
        </View>

        {/* Bottom Actions */}
        <View style={styles.actionContainer}>
          <Animated.View entering={FadeInUp.delay(600)} style={{ width: '100%' }}>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Upload a photo of yourself</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(700)} style={{ width: '100%' }}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate('PhoneBinding')}
            >
              <LinearGradient
                colors={['#8B5CF6', '#EC4899'] as const}
                style={styles.primaryGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.primaryButtonText}>Start to certificate</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  iconGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 40,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    width: '100%',
    marginBottom: 60,
  },
  optionItem: {
    alignItems: 'center',
    width: 90,
  },
  optionIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionLabel: {
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 16,
  },
  actionContainer: {
    width: '100%',
    gap: 16,
    marginTop: 'auto',
    marginBottom: 40,
  },
  secondaryButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#8B5CF6',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  secondaryButtonText: {
    color: '#8B5CF6',
    fontSize: 16,
    fontWeight: '600',
  },
  primaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PhotoUploadPage;
