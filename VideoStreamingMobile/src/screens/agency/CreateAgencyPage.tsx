import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

interface CreateAgencyPageProps {
  navigation: any;
}

import { agencyService } from '../../services/agency.service';
import { Alert, ActivityIndicator } from 'react-native';

const CreateAgencyPage: React.FC<CreateAgencyPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    worldLiveId: '',
    verificationCode: '',
    country: '',
    description: '',
    whatsapp: '',
    hasExperience: 'yes',
    otherPlatforms: '',
    name: '', // Added name field
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      await agencyService.createAgency(formData.name, formData.description);
      Alert.alert('Success', 'Agency created successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Agency') }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create agency');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E8F8F0', '#F5E8FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create an Agency</Text>
        <View style={{ width: 32 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>

          {/* Agency Name Field (New) */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>*Agency Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Agency Name"
              placeholderTextColor="#9CA3AF"
              value={formData.name}
              onChangeText={(text) => handleInputChange('name', text)}
            />
          </View>

          {/* Existing Fields */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>*Your WorldLive id</Text>
            <TextInput
              style={styles.input}
              placeholder="ID Number"
              placeholderTextColor="#9CA3AF"
              value={formData.worldLiveId}
              onChangeText={(text) => handleInputChange('worldLiveId', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>WorldLive Verification Code</Text>
            <View style={styles.row}>
              <TextInput
                style={[styles.input, { flex: 1, marginRight: 8 }]}
                placeholder="Verification Code"
                placeholderTextColor="#9CA3AF"
                value={formData.verificationCode}
                onChangeText={(text) => handleInputChange('verificationCode', text)}
              />
              <TouchableOpacity style={styles.getCodeButton}>
                <LinearGradient
                  colors={['#FF6B9D', '#C44569']}
                  style={StyleSheet.absoluteFill}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
                <Text style={styles.getCodeText}>Get</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Country</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, { paddingRight: 40 }]}
                placeholder="Please enter Country"
                placeholderTextColor="#9CA3AF"
                value={formData.country}
                onChangeText={(text) => handleInputChange('country', text)}
              />
              <Ionicons name="chevron-down" size={20} color="#6B7280" style={styles.inputIcon} />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.input}
              placeholder="Please Add"
              placeholderTextColor="#9CA3AF"
              value={formData.description}
              onChangeText={(text) => handleInputChange('description', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>WhatsApp</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, { paddingRight: 40 }]}
                placeholder="Please fill in whatsApp with country code"
                placeholderTextColor="#9CA3AF"
                value={formData.whatsapp}
                onChangeText={(text) => handleInputChange('whatsapp', text)}
              />
              <Ionicons name="chevron-down" size={20} color="#6B7280" style={styles.inputIcon} />
            </View>
          </View>

          {/* Experience Section */}
          <LinearGradient
            colors={['#E9D5FF', '#FCE7F3']}
            style={styles.experienceCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.experienceTitle}>Experience</Text>
            <Text style={styles.experienceSubtitle}>Add your experience</Text>

            <View style={styles.radioGroup}>
              <TouchableOpacity
                style={styles.radioButton}
                onPress={() => handleInputChange('hasExperience', 'yes')}
              >
                <View style={[styles.radioOuter, formData.hasExperience === 'yes' && styles.radioActive]}>
                  {formData.hasExperience === 'yes' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Yes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioButton}
                onPress={() => handleInputChange('hasExperience', 'no')}
              >
                <View style={[styles.radioOuter, formData.hasExperience === 'no' && styles.radioActive]}>
                  {formData.hasExperience === 'no' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>No</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Name of other Platforms:</Text>
              <TextInput
                style={styles.underlineInput}
                placeholder="Please enter"
                placeholderTextColor="#9CA3AF"
                value={formData.otherPlatforms}
                onChangeText={(text) => handleInputChange('otherPlatforms', text)}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Proof of cooperation:(optional)</Text>
              <TouchableOpacity style={styles.uploadBox}>
                <Ionicons name="camera-outline" size={32} color="#6B7280" />
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* Apply Button */}
          <TouchableOpacity
            style={[styles.applyButton, loading && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <LinearGradient
              colors={['#FF6B9D', '#C44569']}
              style={styles.applyGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.applyText}>Apply</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Warm Tips */}
          <View style={styles.tipsContainer}>
            <Text style={styles.tipsTitle}>Warm Tips :</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipIndex}>1.</Text>
              <Text style={styles.tipText}>Plz invite 5 valid hosts at least within a month after registration.</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIndex}>2.</Text>
              <Text style={styles.tipText}>Valid host: Live for over 2 hours daily at least on one day within a week.</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIndex}>3.</Text>
              <Text style={styles.tipText}>If active valid hosts is less than 5 in a month, platform holds the right to take follow-up action to the agency</Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <FooterBar />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: 'black',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: 'black',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  getCodeButton: {
    borderRadius: 8,
    overflow: 'hidden',
    height: 44, // Match input approximate height
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  getCodeText: {
    color: 'white',
    fontWeight: '600',
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    right: 12,
  },
  experienceCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  experienceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 4,
  },
  experienceSubtitle: {
    fontSize: 12,
    color: '#4B5563',
    marginBottom: 16,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 20,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#9333EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: '#9333EA',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9333EA',
  },
  radioLabel: {
    fontSize: 14,
    color: 'black',
  },
  underlineInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#9CA3AF',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  uploadBox: {
    width: 96,
    height: 96,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButton: {
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 32,
  },
  applyGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  tipsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  tipIndex: {
    fontWeight: 'bold',
    marginRight: 8,
    color: 'black',
  },
  tipText: {
    fontSize: 13,
    color: 'black',
    lineHeight: 18,
    flex: 1,
  },
});

export default CreateAgencyPage;
