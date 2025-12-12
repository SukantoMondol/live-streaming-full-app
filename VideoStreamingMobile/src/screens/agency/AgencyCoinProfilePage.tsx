import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, ImageBackground, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import { authService, User } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface AgencyCoinProfilePageProps {
  navigation: any;
}

const AgencyCoinProfilePage: React.FC<AgencyCoinProfilePageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const medals = ['🐅', '🐉', '🔥', '🦅'];
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error("Failed to fetch user", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#A855F7" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/background.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        {/* Header - Fixed Top */}
        <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
          <View style={styles.streamerInfo}>
            <Image source={user?.avatar ? { uri: user.avatar } : require('../../../assets/user.jpg')} style={styles.headerAvatar} />
            <View>
              <Text style={styles.headerName}>{user?.nickname || user?.username || 'User'}</Text>
              <Text style={styles.headerId}>ID: {user?.id?.substring(0, 8)}</Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={16} color="white" />
            </TouchableOpacity>
            <View style={styles.crownIcon}>
              <Text style={{ fontSize: 16 }}>👑</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Image source={require('../../../assets/user.jpg')} style={styles.statAvatar} />
              <Text style={styles.statText}>19.0k</Text>
            </View>
            <View style={styles.statItem}>
              <Image source={require('../../../assets/user.jpg')} style={styles.statAvatar} />
              <Text style={styles.statText}>10.0k</Text>
            </View>
            <View style={styles.statItem}>
              <Image source={require('../../../assets/user.jpg')} style={styles.statAvatar} />
              <Text style={styles.statText}>+98</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>

          <View style={styles.logoW}>
            <Text style={styles.logoText}>W</Text>
          </View>
        </View>

        {/* Earnings Pill */}
        <View style={styles.earningsContainer}>
          <LinearGradient
            colors={['#FACC15', '#CA8A04']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.earningsPill}
          >
            <Text style={styles.earningsText}>$ {user?.diamonds || 0}</Text>
          </LinearGradient>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingTop: 160 }}>
          {/* Live Stream Seats */}
          <View style={styles.seatsContainer}>
            {/* Main */}
            <View style={styles.seatItem}>
              <LinearGradient
                colors={['#FDBA74', '#F87171']}
                style={styles.seatBorderLarge}
              >
                <Image source={user?.avatar ? { uri: user.avatar } : require('../../../assets/user.jpg')} style={styles.seatAvatarLarge} />
              </LinearGradient>
              <Text style={styles.seatName}>{user?.nickname || 'User'}</Text>
            </View>

            {/* Sub Seats */}
            <View style={styles.seatItem}>
              <LinearGradient
                colors={['#86EFAC', '#22C55E']}
                style={styles.seatBorder}
              >
                <Image source={require('../../../assets/user.jpg')} style={styles.seatAvatar} />
              </LinearGradient>
              <Text style={styles.seatName}>Meet Bros</Text>
              <Text style={styles.seatValue}>$ 0</Text>
            </View>

            <View style={styles.seatItem}>
              <LinearGradient
                colors={['#FDE047', '#FB923C']}
                style={styles.seatBorder}
              >
                <Image source={require('../../../assets/user.jpg')} style={styles.seatAvatar} />
              </LinearGradient>
              <Text style={styles.seatName}>Anushka</Text>
              <Text style={styles.seatValue}>$ 0</Text>
            </View>
          </View>

          <View style={styles.emptySeatsRow}>
            {[3, 4, 5, 6, 7].map(num => (
              <View key={num} style={styles.emptySeatItem}>
                <View style={styles.emptySeatCircle}>
                  <Text style={{ fontSize: 18 }}>👤</Text>
                </View>
                <Text style={styles.seatName}>Seat No:-{num}</Text>
              </View>
            ))}
          </View>

          <View style={{ height: 40 }} />

          {/* Main Content Area */}
          <View style={{ paddingHorizontal: 0 }}>
            {/* Banner */}
            <BlurView intensity={20} tint="dark" style={styles.bannerContainer}>
              <LinearGradient
                colors={['rgba(138, 43, 226, 0.4)', 'rgba(255, 66, 165, 0.4)', 'rgba(255, 140, 66, 0.4)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.bannerGradient}
              >
                <View style={styles.warningIcon}>
                  <Text style={styles.warningText}>!</Text>
                </View>
                <Text style={styles.bannerTitle}>Agency/Coin Seller</Text>
                <Text style={styles.bannerSymbol}>@</Text>
              </LinearGradient>
            </BlurView>

            {/* Profile Card */}
            <View style={styles.profileCardWrapper}>
              <BlurView intensity={40} tint="dark" style={styles.profileCard}>
                <LinearGradient
                  colors={['rgba(138, 43, 226, 0.3)', 'rgba(255, 66, 165, 0.3)', 'rgba(255, 140, 66, 0.3)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />

                {/* Avatar Overlap */}
                <View style={styles.overlapAvatarContainer}>
                  <Image source={user?.avatar ? { uri: user.avatar } : require('../../../assets/user.jpg')} style={styles.overlapAvatar} />
                  <View style={styles.overlapWarning}>
                    <Text style={styles.warningText}>!</Text>
                  </View>
                  <View style={styles.overlapAt}>
                    <Text style={styles.atText}>@</Text>
                  </View>
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.nameRow}>
                    <Text style={styles.profileName}>{user?.nickname || 'User'}</Text>
                    <View style={styles.yellowCheck}>
                      <Ionicons name="checkmark" size={10} color="white" />
                    </View>
                  </View>

                  <View style={styles.infoRow}>
                    <Text style={styles.infoText}>Id : {user?.id?.substring(0, 8)}</Text>
                    <TouchableOpacity style={styles.copyInfoButton}>
                      <Ionicons name="clipboard-outline" size={10} color="white" />
                    </TouchableOpacity>
                    <View style={styles.locationPin}>
                      <Text style={{ fontSize: 10 }}>📍</Text>
                    </View>
                    <Text style={styles.infoText}>India</Text>
                    <Text style={styles.infoText}>♀️</Text>
                  </View>

                  <View style={styles.badgesRow}>
                    <View style={[styles.badge, { backgroundColor: '#9333EA' }]}>
                      <Text style={styles.badgeText}>LV 21</Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: '#22C55E' }]}>
                      <Text style={styles.badgeText}>Agency</Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: '#F97316' }]}>
                      <Text style={styles.badgeText}>Coin Seller</Text>
                    </View>
                  </View>

                  <View style={styles.medalsSection}>
                    <Text style={styles.sectionTitle}>Medal Wall :</Text>
                    <View style={styles.medalsRow}>
                      {medals.map((m, i) => (
                        <View key={i} style={[styles.medalCircle, {
                          backgroundColor: i === 0 ? '#DBEAFE' : i === 1 ? '#60A5FA' : i === 2 ? '#FB923C' : '#F87171'
                        }]}>
                          <Text style={{ fontSize: 20 }}>{m}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View style={styles.noteSection}>
                    <Text style={styles.sectionTitle}>Note</Text>
                    <View style={styles.noteBox}>
                      <Text style={styles.notePlaceholder}>Empty...</Text>
                    </View>
                  </View>

                  <View style={styles.contactBox}>
                    <View style={styles.contactLeft}>
                      <View style={styles.phoneCircle}>
                        <Ionicons name="call" size={18} color="white" />
                      </View>
                      <View>
                        <Text style={styles.contactLabel}>Available 24/7</Text>
                        <Text style={styles.contactValue}>{user?.phone || '+91 XXXXX XXXXX'}</Text>
                      </View>
                    </View>
                    <View style={styles.contactIcon}>
                      <Ionicons name="chevron-down" size={12} color="white" />
                    </View>
                  </View>

                </View>
              </BlurView>
            </View>
          </View>

        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.unfollowButton}>
            <LinearGradient
              colors={['#9333EA', '#F97316']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.unfollowGradient}
            >
              <Text style={styles.unfollowText}>UnFollow</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionIconBtn}>
            <BlurView intensity={30} style={StyleSheet.absoluteFill} tint="light" />
            <Text style={{ fontSize: 20 }}>💬</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionIconBtn}>
            <BlurView intensity={30} style={StyleSheet.absoluteFill} tint="light" />
            <Text style={{ fontSize: 20 }}>🎁</Text>
          </TouchableOpacity>
        </View>

        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <FooterBar />
        </View>

      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    zIndex: 50,
  },
  streamerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerName: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  headerId: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  addButton: {
    width: 20,
    height: 20,
    backgroundColor: '#EC4899',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crownIcon: {
    width: 24,
    height: 28,
    backgroundColor: '#DC2626',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 4,
    marginRight: 40,
  },
  statItem: {
    alignItems: 'center',
  },
  statAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginBottom: 2,
  },
  statText: {
    color: 'white',
    fontSize: 10,
  },
  closeButton: {
    position: 'absolute',
    right: 16,
    top: 50, // Approximate safe area
    width: 32,
    height: 32,
    backgroundColor: '#DC2626',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 60,
  },
  logoW: {
    position: 'absolute',
    right: 16,
    top: 90,
    width: 32,
    height: 32,
    backgroundColor: 'white',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#9333EA',
    fontWeight: 'bold',
    fontSize: 14,
  },
  earningsContainer: {
    alignItems: 'center',
    marginTop: 12,
    zIndex: 50,
    position: 'absolute',
    top: 100,
    width: '100%',
  },
  earningsPill: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  earningsText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  seatsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 20,
  },
  seatItem: {
    alignItems: 'center',
  },
  seatBorderLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatAvatarLarge: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  seatBorder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  seatName: {
    color: 'white',
    fontSize: 10,
    marginTop: 4,
  },
  seatValue: {
    color: 'white',
    fontSize: 10,
  },
  emptySeatsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 16,
  },
  emptySeatItem: {
    alignItems: 'center',
  },
  emptySeatCircle: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#FACC15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerContainer: {
    overflow: 'hidden',
    marginBottom: -16,
    zIndex: 10,
  },
  bannerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  warningIcon: {
    width: 20,
    height: 20,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  warningText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  bannerTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bannerSymbol: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileCardWrapper: {
    paddingHorizontal: 16,
  },
  profileCard: {
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    paddingBottom: 24,
  },
  overlapAvatarContainer: {
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: 16,
    position: 'relative',
  },
  overlapAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'white',
  },
  overlapWarning: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 24,
    height: 24,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlapAt: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  atText: {
    color: 'white',
    fontSize: 12,
  },
  cardContent: {
    paddingHorizontal: 20,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  yellowCheck: {
    width: 18,
    height: 18,
    backgroundColor: '#FACC15',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  infoText: {
    color: 'white',
    fontSize: 12,
  },
  copyInfoButton: {
    width: 16,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationPin: {
    width: 16,
    height: 16,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  medalsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  medalsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  medalCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteSection: {
    marginBottom: 20,
  },
  noteBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
    padding: 12,
    height: 50,
    justifyContent: 'center',
  },
  notePlaceholder: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
  },
  contactBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  phoneCircle: {
    width: 36,
    height: 36,
    backgroundColor: '#22C55E',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactLabel: {
    color: 'white',
    fontSize: 10,
  },
  contactValue: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  contactIcon: {
    width: 20,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 90,
    left: 16,
    right: 16,
    flexDirection: 'row',
    gap: 12,
    zIndex: 50,
  },
  unfollowButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
  },
  unfollowGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unfollowText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  actionIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)', // fallback if blur too faint
  },
});

export default AgencyCoinProfilePage;
