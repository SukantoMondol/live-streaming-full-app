import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

interface ProfileEditPageProps {
  navigation: any;
}

const ProfileEditPage: React.FC<ProfileEditPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Profile');

  return (
    <View style={styles.container}>
      {/* Header Background */}
      <View style={styles.headerImageContainer}>
        <Image
          source={require('../../../assets/image1.png')}
          style={styles.headerImage}
          resizeMode="cover"
        />
        {/* Gradient Overlay for better text visibility if needed */}
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Top Buttons */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('EditProfileForm')}
        >
          <Ionicons name="create-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Profile Card Section */}
      <View style={styles.cardContainer}>
        <LinearGradient
          colors={['#E9D5FF', '#FCE7F3']} // Purple to Pink
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
            {/* Profile Picture */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatarWrapper}>
                <Image source={require('../../../assets/image1.png')} style={styles.avatar} />
              </View>
            </View>

            {/* Name */}
            <Text style={styles.nameText}>Wamiqa Jain</Text>

            {/* Info Row */}
            <View style={styles.infoRow}>
              <Text style={styles.infoText}>ID: 7205322</Text>
              <TouchableOpacity style={styles.copyButton}>
                <Ionicons name="copy-outline" size={12} color="#6B7280" />
              </TouchableOpacity>
              <Ionicons name="female" size={14} color="#EF4444" style={{ marginHorizontal: 4 }} />
              <Text style={styles.infoText}>India</Text>
              <Ionicons name="heart" size={14} color="#EC4899" style={{ marginLeft: 4 }} />
            </View>

            {/* Badges */}
            <View style={styles.badgeRow}>
              <View style={[styles.badge, styles.badgePurple]}>
                <Text style={styles.badgeText}>LV 21</Text>
              </View>
              <View style={[styles.badge, styles.badgeGray]}>
                <Text style={styles.badgeText}>11</Text>
              </View>
              <View style={[styles.badge, styles.badgeOrange]}>
                <Text style={styles.badgeText}>VIP4</Text>
              </View>
            </View>

            {/* Medal Wall */}
            <View style={styles.sectionContainer}>
              <View style={styles.medalRow}>
                <Text style={styles.sectionLabel}>Medal Wall :</Text>
                <View style={styles.medalsGroup}>
                  <View style={styles.medalIcon}><Text>🏅</Text></View>
                  <View style={[styles.medalIcon, { backgroundColor: '#A855F7' }]}><Text>🏆</Text></View>
                  <View style={[styles.medalIcon, { backgroundColor: 'white' }]}><Text>🥇</Text></View>
                </View>
              </View>
            </View>

            {/* Fans Ranking */}
            <View style={styles.rankingContainer}>
              <View style={styles.rankingHeader}>
                <View>
                  <Text style={styles.rankingTitle}>Fans Ranking List</Text>
                  <Text style={styles.rankingSub}>Top 3 weekly contributors</Text>
                </View>
                <View style={styles.rankingAvatars}>
                  <View style={styles.rankAvatar}><Text>👑</Text></View>
                  <View style={styles.rankAvatar}><Text>👑</Text></View>
                  <View style={styles.rankAvatar}><Text>👑</Text></View>
                </View>
              </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={[styles.tabButton, activeTab === 'Profile' ? styles.tabActive : styles.tabInactive]}
                onPress={() => setActiveTab('Profile')}
              >
                <Text style={styles.tabText}>Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabButton, activeTab === 'Moments' ? styles.tabActive : styles.tabInactive]}
                onPress={() => setActiveTab('Moments')}
              >
                <Text style={styles.tabText}>Moments</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Actions */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.followActionBtn}>
                <LinearGradient
                  colors={['#8B5CF6', '#EC4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.followGradient}
                >
                  <Text style={styles.followText}>Follow</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.chatActionBtn}>
                <Ionicons name="chatbubble-ellipses" size={24} color="white" />
              </TouchableOpacity>
            </View>

          </ScrollView>
        </LinearGradient>
      </View>

      <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
        <FooterBar />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  headerImageContainer: {
    height: 300,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    flex: 1,
    marginTop: 240, // Overlap with image
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -80, // Negative margin to pull avatar up
    marginBottom: 10,
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'white',
    overflow: 'hidden',
    elevation: 5,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    marginHorizontal: 4,
  },
  copyButton: {
    padding: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  badgePurple: { backgroundColor: '#9333EA' },
  badgeGray: { backgroundColor: '#6B7280' },
  badgeOrange: { backgroundColor: '#F97316' },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionContainer: {
    backgroundColor: 'rgba(75, 85, 99, 0.8)', // gray-600/80
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  medalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  medalsGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  medalIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankingContainer: {
    backgroundColor: '#BFDBFE', // blue-200
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  rankingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rankingTitle: {
    color: '#1E40AF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  rankingSub: {
    color: '#2563EB',
    fontSize: 12,
  },
  rankingAvatars: {
    flexDirection: 'row',
    gap: 4,
  },
  rankAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#FBCFE8', // pink-200
  },
  tabInactive: {
    backgroundColor: '#D1D5DB', // gray-300
  },
  tabText: {
    fontWeight: '500',
    color: 'black',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  followActionBtn: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
  },
  followGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  followText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  chatActionBtn: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#4ADE80',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileEditPage;
