import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { agencyService, Agency } from '../../services/agency.service';
import { authService, User } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface AgencyCenterScreenProps {
  navigation: any;
}

const AgencyCenterScreen: React.FC<AgencyCenterScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('SUMMARY');
  const [showHelpOverlay, setShowHelpOverlay] = useState(false);
  const [agency, setAgency] = useState<Agency | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      if (currentUser) {
        const agencyData = await agencyService.getMyAgency();
        setAgency(agencyData);
      }
    } catch (error) {
      console.error("Error fetching agency center data", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#A855F7" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#D4F4DD', '#E8D5FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Agency Center</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50, paddingHorizontal: 20 }}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Image source={user?.avatar ? { uri: user.avatar } : require('../../../assets/user.jpg')} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{user?.username || 'User'}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Agency</Text>
                  <Ionicons name="shield-checkmark" size={10} color="white" />
                </View>
              </View>
              <View style={styles.idRow}>
                <Text style={styles.idText}>ID: {user?.id?.substring(0, 8)}</Text>
                <TouchableOpacity style={styles.copyButton}>
                  <Ionicons name="copy-outline" size={12} color="black" />
                </TouchableOpacity>
              </View>

              {/* Office Admin Button */}
              <TouchableOpacity
                style={styles.adminButton}
                onPress={() => navigation.navigate('AgentInfo')}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={styles.iconCircle}>
                    <Ionicons name="person" size={12} color="white" />
                  </View>
                  <Text style={styles.adminText}>Office Admin</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.adminName}>{agency?.name || 'No Agency'}</Text>
                  <Ionicons name="chevron-forward" size={14} color="black" />
                </View>
              </TouchableOpacity>

              {/* Face ID Row */}
              <View style={styles.faceIdRow}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={styles.iconCircle}>
                    <Ionicons name="scan" size={12} color="white" />
                  </View>
                  <Text style={styles.adminText}>Face ID</Text>
                </View>
                <Ionicons name="chevron-forward" size={14} color="black" />
              </View>
            </View>
          </View>
        </View>

        {/* Invite Card */}
        <View style={styles.inviteCard}>
          <Text style={styles.inviteTitle}>Invite Creator & Agency</Text>

          <View style={styles.inviteRow}>
            <Text style={styles.inviteLabel}>2 Number of creators</Text>
            <View style={styles.inviteAction}>
              <Ionicons name="chevron-forward" size={16} color="black" />
              <TouchableOpacity
                style={[styles.inviteButton, { backgroundColor: '#FF8C00' }]}
                onPress={() => navigation.navigate('InviteHost')}
              >
                <Text style={styles.inviteButtonText}>Invite Creator</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inviteRow}>
            <Text style={styles.inviteLabel}>5 Number of creators</Text>
            <View style={styles.inviteAction}>
              <Ionicons name="chevron-forward" size={16} color="black" />
              <TouchableOpacity style={[styles.inviteButton, { backgroundColor: '#32CD32' }]}>
                <Text style={styles.inviteButtonText}>Invite Agency</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {['SUMMARY', 'CREATOR', 'INVITE AGENCY', 'MYSELF'].map(tab => ( // Typo fix MYSEIF -> MYSELF
            <TouchableOpacity
              key={tab}
              style={[styles.tabButton, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'SUMMARY' && (
          <View style={{ gap: 16 }}>
            {/* Total Bonus */}
            <View style={styles.bonusCard}>
              <View style={styles.bonusLeft}>
                <Text style={styles.bonusLabel}>Total Bonus: 0</Text>
                <View style={styles.coinStack}>
                  <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                  <Ionicons name="logo-bitcoin" size={16} color="#FFD700" style={{ marginLeft: -8 }} />
                </View>
                <Ionicons name="help-circle-outline" size={16} color="black" />
              </View>
              <View style={styles.bonusRight}>
                <Text style={styles.detailsText}>Details</Text>
                <Ionicons name="chevron-forward" size={14} color="black" />
              </View>
            </View>

            {/* Divide Up */}
            <View style={styles.divideCard}>
              <Ionicons name="pie-chart" size={20} color="#8B5CF6" />
              <Text style={styles.divideLabel}>Divide Up</Text>
              <Text style={styles.divideAmount}>0.00</Text>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Help Overlay */}
      {showHelpOverlay && (
        <View style={styles.overlayContainer}>
          <BlurView intensity={10} style={StyleSheet.absoluteFill} tint="dark" />
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setShowHelpOverlay(false)}
          />

          <LinearGradient
            colors={['#A8F5A8', '#90EE90']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.helpDialog}
          >
            <Text style={styles.helpTitle}>Need help? contact Admin</Text>

            <View style={styles.adminProfile}>
              <Image source={require('../../../assets/user.jpg')} style={styles.adminAvatar} />
              <Text style={styles.adminNameLarge}>World</Text>
            </View>

            <View style={styles.phoneRow}>
              <Text style={styles.phoneText}>+44 54546789</Text>
              <TouchableOpacity style={styles.copyIcon}>
                <Ionicons name="copy-outline" size={12} color="black" />
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center' }}>
              <TouchableOpacity
                style={styles.supportBtn}
                onPress={() => setShowHelpOverlay(false)}
              >
                <Ionicons name="headset" size={24} color="#FFD700" />
              </TouchableOpacity>
              <Text style={styles.supportLabel}>Official live Support</Text>
            </View>
          </LinearGradient>
        </View>
      )}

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
  profileCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  profileRow: {
    flexDirection: 'row',
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A855F7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  idText: {
    fontSize: 14,
    color: 'black',
  },
  copyButton: {
    width: 20,
    height: 20,
    backgroundColor: '#D1D5DB',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adminButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    padding: 4,
    borderRadius: 8,
    // backgroundColor: 'rgba(0,0,0,0.02)' // optional hover effect
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#A855F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  adminText: {
    fontSize: 14,
    color: 'black',
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  adminName: {
    fontSize: 14,
    color: 'black',
  },
  faceIdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inviteCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inviteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 16,
  },
  inviteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  inviteLabel: {
    fontSize: 14,
    color: 'black',
  },
  inviteAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inviteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  inviteButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: 'black',
  },
  tabText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  activeTabText: {
    color: 'black',
  },
  bonusCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bonusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bonusLabel: {
    fontSize: 14,
    color: 'black',
  },
  coinStack: {
    flexDirection: 'row',
  },
  bonusRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailsText: {
    fontSize: 12,
    color: 'black',
  },
  divideCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  divideLabel: {
    fontSize: 14,
    color: 'black',
    flex: 1,
  },
  divideAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  overlayContainer: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  helpDialog: {
    width: width - 60,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20,
  },
  adminProfile: {
    alignItems: 'center',
    marginBottom: 16,
  },
  adminAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  adminNameLarge: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  phoneText: {
    fontSize: 16,
    color: 'black',
  },
  copyIcon: {
    width: 20,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#60A5FA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  supportLabel: {
    fontSize: 14,
    color: 'black',
  },
});

export default AgencyCenterScreen;
