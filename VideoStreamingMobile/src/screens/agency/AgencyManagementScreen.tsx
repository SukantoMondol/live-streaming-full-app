import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { agencyService, Agency } from '../../services/agency.service';
import { authService, User } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface AgencyManagementScreenProps {
  navigation: any;
}

const AgencyManagementScreen: React.FC<AgencyManagementScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('SUMMARY');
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
      console.error("Error fetching agency management data", error);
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
        <Text style={styles.headerTitle}>Agency Management</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50, paddingHorizontal: 20 }}>

        {/* Profile Card */}
        <LinearGradient
          colors={['#A8F5A8', '#90EE90']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          <View style={styles.profileRow}>
            <Image source={user?.avatar ? { uri: user.avatar } : require('../../../assets/user.jpg')} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{user?.username || 'User'}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Agency</Text>
                </View>
              </View>
              <Text style={styles.idText}>ID: {user?.id?.substring(0, 8)}</Text>

              <View style={styles.supportRow}>
                <View style={styles.supportItem}>
                  <View style={styles.miniIcon}>
                    <Ionicons name="headset" size={12} color="white" />
                  </View>
                  <Text style={styles.supportText}>Support</Text>
                </View>
                <View style={styles.supportItem}>
                  <Image source={require('../../../assets/user.jpg')} style={styles.miniAvatar} />
                  <Text style={styles.supportText}>World</Text>
                  <Ionicons name="chevron-forward" size={14} color="black" />
                </View>
              </View>

              <View style={styles.levelRow}>
                <View style={styles.supportItem}>
                  <View style={styles.miniIcon}>
                    <Ionicons name="ribbon" size={12} color="white" />
                  </View>
                  <Text style={styles.supportText}>My Agency Level</Text>
                </View>
                <View style={styles.supportItem}>
                  <Text style={styles.levelPercent}>A:16%</Text>
                  <Ionicons name="chevron-forward" size={14} color="black" />
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Invite Card */}
        <View style={styles.inviteCard}>
          <Text style={styles.inviteTitle}>Invite Creator & Agency</Text>

          <View style={styles.inviteRow}>
            <Text style={styles.inviteLabel}>Number of Host</Text>
            <View style={styles.inviteAction}>
              <Ionicons name="chevron-forward" size={16} color="black" />
              <TouchableOpacity style={[styles.inviteButton, { backgroundColor: '#FF8C00' }]}>
                <Text style={styles.inviteButtonText}>Invite Host</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inviteRow}>
            <Text style={styles.inviteLabel}>Number of Sub agent</Text>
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
          {['SUMMARY', 'Host', 'Sub AGENCY', 'MINE'].map(tab => (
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
                <Text style={styles.bonusLabel}>Total Bonus:</Text>
                <View style={styles.coinStack}>
                  <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                  <Ionicons name="logo-bitcoin" size={16} color="#FFD700" style={{ marginLeft: -8 }} />
                </View>
                <Text style={styles.bonusLabel}>0 0</Text>
              </View>
              <View style={styles.bonusRight}>
                <Text style={styles.detailsText}>Details</Text>
                <Ionicons name="chevron-forward" size={14} color="black" />
              </View>
            </View>

            {/* Reward 1 */}
            <View style={[styles.rewardCard, { backgroundColor: '#FFFACD' }]}>
              <View style={styles.rewardHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={[styles.rewardTitle, { color: '#F97316' }]}>Reward 1</Text>
                  <Text style={styles.rewardSubtitle}>HostCommission</Text>
                  <Ionicons name="help-circle-outline" size={16} color="black" />
                </View>
              </View>
              <View style={styles.rewardContent}>
                <Text style={styles.rewardLabel}>Commission</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.rewardValue}>6%</Text>
                  <View style={styles.coinRow}>
                    <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                    <Text style={styles.rewardAmount}>0</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Reward 2 */}
            <View style={[styles.rewardCard, { backgroundColor: '#E6F3FF' }]}>
              <View style={styles.rewardHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={[styles.rewardTitle, { color: '#3B82F6' }]}>Reward 2</Text>
                  <Text style={styles.rewardSubtitle}>Agent Commission</Text>
                  <Ionicons name="help-circle-outline" size={16} color="black" />
                </View>
              </View>
              <View style={styles.rewardContent}>
                <Text style={styles.rewardLabel}>Commission</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.rewardValue}>6%</Text>
                  <View style={styles.coinRow}>
                    <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                    <Text style={styles.rewardAmount}>0</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Total Commission */}
            <View style={[styles.rewardCard, { backgroundColor: '#FFE4E1' }]}>
              <View style={styles.rewardHeader}>
                <Text style={[styles.rewardTitle, { color: '#EF4444' }]}>Reward</Text>
                <Text style={styles.rewardSubtitle}>Total Commission</Text>
              </View>
              <View style={[styles.rewardContent, { justifyContent: 'flex-start', gap: 8 }]}>
                <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                <Text style={styles.rewardLabel}>Earned</Text>
                <Text style={styles.rewardBigAmount}>0.00</Text>
              </View>
            </View>

          </View>
        )}

      </ScrollView>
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
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  profileCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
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
    backgroundColor: '#A855F7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  idText: {
    fontSize: 14,
    color: 'black',
    marginBottom: 12,
  },
  supportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  miniIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#A855F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportText: {
    fontSize: 14,
    color: 'black',
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  levelPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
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
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#A855F7',
  },
  tabText: {
    fontSize: 12,
    color: 'black',
    fontWeight: '600',
  },
  activeTabText: {
    color: 'white',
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
  rewardCard: {
    borderRadius: 12,
    padding: 16,
  },
  rewardHeader: {
    marginBottom: 8,
  },
  rewardTitle: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  rewardSubtitle: {
    fontSize: 14,
    color: 'black',
  },
  rewardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardLabel: {
    fontSize: 14,
    color: 'black',
  },
  rewardValue: {
    fontWeight: 'bold',
    fontSize: 14,
    color: 'black',
  },
  coinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rewardAmount: {
    fontSize: 14,
    color: 'black',
  },
  rewardBigAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default AgencyManagementScreen;
