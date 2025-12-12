import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image, Dimensions, Modal, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { agencyService } from '../../services/agency.service';

const { width } = Dimensions.get('window');

interface InviteHostScreenProps {
  navigation: any;
}

const InviteHostScreen: React.FC<InviteHostScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [inviterId, setInviterId] = useState('');
  const [showRules, setShowRules] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInvite = async () => {
    if (!inviterId.trim()) {
      Alert.alert('Error', 'Please enter a valid Host ID');
      return;
    }

    setLoading(true);
    try {
      await agencyService.inviteHost(inviterId);
      Alert.alert('Success', 'Invitation sent successfully!');
      setInviterId('');
    } catch (error) {
      Alert.alert('Error', 'Failed to send invitation. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E8F8F0', '#E8D5FF', '#F5F0FF']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Invite Host</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>

        {/* Decorative Avatars Section */}
        <View style={styles.heroSection}>
          {/* Floating Elements (Mocking CSS positions from source) */}
          <Text style={[styles.floatingEmoji, { top: 16, right: 96, fontSize: 28 }]}>💵</Text>
          <Text style={[styles.floatingEmoji, { top: 40, right: 32, fontSize: 24 }]}>💵</Text>
          <Text style={[styles.floatingEmoji, { top: 64, right: 128, fontSize: 32 }]}>💵</Text>
          <Text style={[styles.floatingEmoji, { top: 24, left: 32, fontSize: 24 }]}>💵</Text>

          <Text style={[styles.floatingEmoji, { top: 32, right: 64, fontSize: 24 }]}>💎</Text>
          <Text style={[styles.floatingEmoji, { top: 88, left: 48, fontSize: 20 }]}>💎</Text>

          <Image
            source={require('../../../assets/invest.png')}
            style={styles.heroImage}
            resizeMode="contain"
          />

          <View style={styles.rulesButtonContainer}>
            <TouchableOpacity onPress={() => setShowRules(true)}>
              <LinearGradient
                colors={['#9B59B6', '#8E44AD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.rulesButton}
              >
                <Text style={styles.rulesText}>Rules</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Host Invitation Banner */}
        <LinearGradient
          colors={['#E8D5FF', '#F5E8FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.banner}
        >
          <Text style={styles.bannerText}>Host Invitation</Text>
        </LinearGradient>

        {/* Inviter ID Input */}
        <View style={styles.card}>
          <Text style={styles.inputLabel}>Enter the host's ID to invite</Text>
          <TextInput
            style={styles.input}
            placeholder="Please enter the Host ID"
            placeholderTextColor="#9CA3AF"
            value={inviterId}
            onChangeText={setInviterId}
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleInvite} disabled={loading}>
            <LinearGradient
              colors={['#4A90E2', '#FF6B9D']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.sendGradient}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.sendText}>Send Invitation</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.card}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Total Inviter</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Accepted</Text>
            </View>
          </View>
        </View>

        {/* My Invitations */}
        <View style={[styles.card, { minHeight: 150, alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={styles.cardTitle}>My Invitations</Text>
          <Text style={styles.emptyText}>You haven't invited anyone yet</Text>
        </View>

      </ScrollView>

      {/* Invite Now Button - Fixed Bottom */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.inviteNowButton}
          onPress={() => navigation.navigate('InviteFriend')}
        >
          <LinearGradient
            colors={['#90EE90', '#98FB98']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.inviteNowGradient}
          >
            <Text style={styles.inviteNowText}>Invite Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Rules Modal */}
      <Modal
        visible={showRules}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowRules(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Rules</Text>
              <TouchableOpacity onPress={() => setShowRules(false)}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <View style={styles.rulesList}>
              <View style={styles.ruleItem}>
                <Text style={styles.ruleNumber}>1.</Text>
                <Text style={styles.ruleText}>Sent invitation to your Friend</Text>
              </View>
              <View style={styles.ruleItem}>
                <Text style={styles.ruleNumber}>2.</Text>
                <Text style={styles.ruleText}>Download Application from your reference and create account</Text>
              </View>
              <View style={styles.ruleItem}>
                <Text style={styles.ruleNumber}>3.</Text>
                <Text style={styles.ruleText}>On first 5 recharge Diamond you got up-to 5% of diamond which they recharge</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>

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
    zIndex: 10,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  heroSection: {
    height: 200,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroImage: {
    width: '80%',
    height: 180,
  },
  floatingEmoji: {
    position: 'absolute',
    color: '#EAB308',
    fontWeight: 'bold',
    zIndex: 5,
  },
  rulesButtonContainer: {
    position: 'absolute',
    right: 20,
    bottom: 0,
  },
  rulesButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  rulesText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },
  banner: {
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 16,
    marginHorizontal: 0,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'black',
  },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputLabel: {
    color: '#F97316',
    fontWeight: '500',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    fontSize: 14,
    color: 'black',
  },
  sendButton: {
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sendGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#4B5563',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    alignSelf: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  inviteNowButton: {
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  inviteNowGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inviteNowText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#1F2937',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 320,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  rulesList: {
    gap: 16,
  },
  ruleItem: {
    flexDirection: 'row',
    gap: 12,
  },
  ruleNumber: {
    color: '#A855F7',
    fontWeight: 'bold',
  },
  ruleText: {
    color: 'white',
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default InviteHostScreen;
