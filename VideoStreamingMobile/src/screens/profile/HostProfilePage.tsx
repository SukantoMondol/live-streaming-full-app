import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, ScrollView, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import { userService, User } from '../../services/user.service';
import { authService } from '../../services/auth.service';

const { width, height } = Dimensions.get('window');

interface HostProfilePageProps {
  navigation: any;
  route: any;
}

const HostProfilePage: React.FC<HostProfilePageProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [host, setHost] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = route.params?.userId;

  useEffect(() => {
    loadHostProfile();
  }, [userId]);

  const loadHostProfile = async () => {
    try {
      setLoading(true);
      if (userId) {
        const data = await userService.getUser(userId);
        setHost(data);
      } else {
        // Fallback to current user if no ID passed (e.g. previewing own profile)
        const currentUser = await authService.getCurrentUser();
        setHost(currentUser);
      }
    } catch (error) {
      console.error('Failed to load host profile', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  const displayName = host?.nickname || 'Unknown User';
  const displayId = host?.id || '---';
  const displayAvatar = host?.avatar ? { uri: host.avatar } : require('../../../assets/image1.png');
  const displayLevel = host?.level || 1;

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={require('../../../assets/background.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <View style={styles.darkOverlay} />

      {/* Top Header Section */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.topRow}>
          {/* Streamer Info */}
          <View style={styles.streamerContainer}>
            <View style={styles.avatarBorder}>
              <Image source={displayAvatar} style={styles.avatar} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.streamerName}>{displayName}</Text>
              <Text style={styles.streamerId}>ID: {displayId}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Ionicons name="add" size={16} color="white" />
            </TouchableOpacity>
            <View style={styles.rankBadge}>
              <Text style={{ fontSize: 12 }}>👑</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Viewers & Earnings */}
        <View style={styles.statsRow}>
          <View style={styles.viewerGroup}>
            <View style={styles.viewerItem}>
              <Image source={require('../../../assets/image2.png')} style={styles.viewerAvatar} />
              <Text style={styles.viewerStat}>19.0k</Text>
            </View>
            <View style={styles.viewerItem}>
              <Image source={require('../../../assets/image1.png')} style={styles.viewerAvatar} />
              <Text style={styles.viewerStat}>10.0k</Text>
            </View>
            <View style={styles.viewerItem}>
              <Image source={require('../../../assets/image2.png')} style={styles.viewerAvatar} />
              <Text style={styles.viewerStat}>+98</Text>
            </View>
          </View>
        </View>

        <View style={styles.earningsContainer}>
          <LinearGradient
            colors={['#EAB308', '#CA8A04']}
            style={styles.earningsPill}
          >
            <Text style={{ fontSize: 14 }}>🪙</Text>
            <Text style={styles.earningsText}>$ 100.10 k</Text>
          </LinearGradient>
        </View>
      </View>

      {/* W Logo */}
      <View style={[styles.wLogo, { top: insets.top + 60 }]}>
        <Text style={styles.wText}>W</Text>
      </View>

      {/* Middle Section - Seats Preview */}
      <View style={styles.seatsContainer}>
        <View style={styles.mainSeats}>
          <View style={styles.seatItem}>
            <View style={[styles.seatAvatarWrapper, { borderColor: '#F97316' }]}> {/* orange */}
              <Image source={displayAvatar} style={styles.seatAvatar} />
            </View>
            <Text style={styles.seatName}>{displayName}</Text>
          </View>

          <View style={styles.seatItem}>
            <View style={[styles.seatAvatarWrapper, { borderColor: '#4ADE80' }]}> {/* green */}
              <Image source={require('../../../assets/image2.png')} style={styles.seatAvatarMain} />
            </View>
            <Text style={styles.seatName}>Meet Bros</Text>
            <Text style={styles.seatEarnings}>$ 0</Text>
          </View>

          <View style={styles.seatItem}>
            <View style={[styles.seatAvatarWrapper, { borderColor: '#EAB308' }]}> {/* yellow */}
              <Image source={require('../../../assets/image1.png')} style={styles.seatAvatarMain} />
            </View>
            <Text style={styles.seatName}>Anushka</Text>
            <Text style={styles.seatEarnings}>$ 0</Text>
          </View>
        </View>

        <View style={styles.smallSeatsRow}>
          {[3, 4, 5, 6, 7].map((num) => (
            <View key={num} style={styles.smallSeatItem}>
              <View style={styles.smallSeatCircle}>
                <Ionicons name="person" size={16} color="#EAB308" />
              </View>
              <Text style={styles.smallSeatText}>Seat No:-{num}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Profile Card Overlay - Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <BlurView intensity={30} tint="dark" style={styles.blurContainer}>
          <LinearGradient
            colors={['rgba(168, 85, 247, 0.4)', 'rgba(236, 72, 153, 0.4)']}
            style={styles.cardGradient}
          >
            {/* Profile Pic Overlap */}
            <View style={styles.profilePicWrapper}>
              <View style={styles.profilePicContainer}>
                <Image source={displayAvatar} style={styles.profilePic} />
                <View style={styles.alertIcon}><Text style={{ fontSize: 10 }}>⚠️</Text></View>
                <View style={styles.atIcon}><Text style={{ color: 'white', fontSize: 10 }}>@</Text></View>
              </View>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.nameRow}>
                <Text style={styles.profileName}>{displayName}</Text>
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark" size={10} color="white" />
                </View>
              </View>

              <View style={styles.detailsRow}>
                <Text style={styles.detailText}>ID : {displayId}</Text>
                <TouchableOpacity style={styles.copyIcon}>
                  <Ionicons name="copy-outline" size={12} color="white" />
                </TouchableOpacity>
                <View style={styles.locationBadge}><Ionicons name="location" size={10} color="white" /></View>
                <Text style={styles.detailText}>{host?.country || 'Global'}</Text>
                <Text style={styles.detailText}>{host?.gender === 'female' ? '♀️' : '♂️'}</Text>
              </View>

              <View style={styles.badgesRow}>
                <View style={[styles.levelBadge, { backgroundColor: '#9333EA' }]}><Text style={styles.levelBadgeText}>LV {displayLevel}</Text></View>
                <View style={[styles.levelBadge, { backgroundColor: '#4B5563', flexDirection: 'row', gap: 2 }]}>
                  <Ionicons name="mic" size={10} color="white" />
                  <Text style={styles.levelBadgeText}>11</Text>
                </View>
                <View style={[styles.levelBadge, { backgroundColor: '#F97316' }]}><Text style={styles.levelBadgeText}>VIP{Math.floor(displayLevel / 10)}</Text></View>
              </View>

              <View style={styles.medalRef}>
                <Text style={styles.medalLabel}>Medal Wall :</Text>
                <View style={styles.miniMedals}>
                  <View style={[styles.miniMedal, { backgroundColor: '#3B82F6' }]}><Text>🐉</Text></View>
                  <View style={[styles.miniMedal, { backgroundColor: '#A855F7' }]}><Text>🔥</Text></View>
                  <View style={[styles.miniMedal, { backgroundColor: '#93C5FD' }]}><Text>🐅</Text></View>
                </View>
              </View>

              <View style={styles.statsLayout}>
                <View style={styles.statBox}><Text style={styles.statNum}>1.2k</Text><Text style={styles.statLabel}>Followers</Text></View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}><Text style={styles.statNum}>500</Text><Text style={styles.statLabel}>Following</Text></View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}><Text style={styles.statNum}>100k</Text><Text style={styles.statLabel}>Send</Text></View>
              </View>

              <View style={styles.actionButtonsRow}>
                <TouchableOpacity style={styles.actionMainBtn}>
                  <LinearGradient colors={['#EC4899', '#8B5CF6']} style={styles.actionGradient}>
                    <Text style={styles.actionBtnText}>Follow</Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: '#22C55E' }]}>
                  <Ionicons name="chatbubble-ellipses" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: '#F97316' }]}>
                  <Ionicons name="call" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: '#A855F7' }]}>
                  <Text style={{ fontSize: 20 }}>🎁</Text>
                </TouchableOpacity>
              </View>

            </View>
          </LinearGradient>
        </BlurView>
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
    backgroundColor: 'black',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  header: {
    paddingHorizontal: 16,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streamerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 4,
  },
  avatarBorder: {
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 18,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  infoText: {
    marginHorizontal: 8,
  },
  streamerName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  streamerId: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
  followButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EC4899',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  rankBadge: {
    backgroundColor: '#DC2626',
    width: 24,
    height: 24,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  viewerGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  viewerItem: {
    alignItems: 'center',
  },
  viewerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'white',
    marginBottom: 2,
  },
  viewerStat: {
    color: 'white',
    fontSize: 10,
  },
  earningsContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  earningsPill: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    gap: 6,
  },
  earningsText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  wLogo: {
    position: 'absolute',
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  wText: {
    color: '#7C3AED',
    fontWeight: 'bold',
    fontSize: 14,
  },
  seatsContainer: {
    marginTop: 60,
    paddingHorizontal: 20,
  },
  mainSeats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  seatItem: {
    alignItems: 'center',
  },
  seatAvatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  seatAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  seatAvatarMain: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  seatName: {
    color: 'white',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  seatEarnings: {
    color: 'white',
    fontSize: 10,
    opacity: 0.8,
  },
  smallSeatsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  smallSeatItem: {
    alignItems: 'center',
    width: 50,
  },
  smallSeatCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderWidth: 1,
    borderColor: '#EAB308',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallSeatText: {
    color: 'white',
    fontSize: 8,
    marginTop: 2,
    textAlign: 'center',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    height: 380,
    borderRadius: 24,
    overflow: 'hidden',
  },
  blurContainer: {
    flex: 1,
  },
  cardGradient: {
    flex: 1,
    padding: 20,
  },
  profilePicWrapper: {
    alignItems: 'center',
    marginTop: -50,
    marginBottom: 10,
  },
  profilePicContainer: {
    position: 'relative',
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: 'white',
  },
  alertIcon: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#EF4444',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  atIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#3B82F6',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    alignItems: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  profileName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  verifiedBadge: {
    backgroundColor: '#3B82F6',
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  detailText: {
    color: 'white',
    fontSize: 12,
  },
  copyIcon: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 2,
    borderRadius: 4,
  },
  locationBadge: {
    backgroundColor: '#EF4444',
    padding: 2,
    borderRadius: 8,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  levelBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  medalRef: {
    marginBottom: 16,
    alignItems: 'center',
  },
  medalLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 6,
  },
  miniMedals: {
    flexDirection: 'row',
    gap: 8,
  },
  miniMedal: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsLayout: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginBottom: 16,
  },
  statBox: {
    alignItems: 'center',
  },
  statNum: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  actionMainBtn: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  actionIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HostProfilePage;
