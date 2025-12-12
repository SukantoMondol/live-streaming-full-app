import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

interface CountryScreenProps {
  navigation: any;
}

import userService from '../../services/user.service';

const CountryScreen: React.FC<CountryScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Explore');
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const allUsers = await userService.getAllUsers(); // Fetch all users
      setUsers(allUsers);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const tabs = ['Recent', 'Follow', 'Popular', 'Explore'];
  const recentCountries = ['Afghanistan', 'Albania', 'Algeria', 'India'];
  const countryList = ['Afghanistan', 'Philippines', 'Algeria', 'India'];

  const getFlag = (country: string) => {
    switch (country) {
      case 'Afghanistan': return '🇦🇫';
      case 'Albania': return '🇦🇱';
      case 'Algeria': return '🇩🇿';
      case 'India': return '🇮🇳';
      case 'Philippines': return '🇵🇭';
      default: return '🏴';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={{ paddingTop: insets.top + 10, paddingHorizontal: 20 }}>
        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Recent Countries */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {recentCountries.map((country, index) => (
              <BlurView key={index} intensity={20} tint="light" style={styles.countryPill}>
                <Text style={styles.flagEmoji}>{getFlag(country)}</Text>
                <Text style={styles.countryName}>{country}</Text>
              </BlurView>
            ))}
          </ScrollView>
        </View>

        {/* Country List */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Country list</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {countryList.map((country, index) => (
              <BlurView key={index} intensity={20} tint="light" style={styles.countryPill}>
                <Text style={styles.flagEmoji}>{getFlag(country)}</Text>
                <Text style={styles.countryName}>{country}</Text>
              </BlurView>
            ))}
          </ScrollView>
        </View>

        {/* Content Grid */}
        <View style={styles.grid}>
          {users.map((user, index) => (
            <TouchableOpacity
              key={user.id || index}
              style={styles.cardContainer}
              onPress={() => navigation.navigate('Profile', { userId: user.id })}
            >
              <View style={styles.cardImagePlaceholder}>
                {user.avatar ? (
                  <Image source={{ uri: user.avatar }} style={{ width: '100%', height: '100%' }} />
                ) : (
                  <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.2)' }}>
                    <LinearGradient
                      colors={['rgba(139, 92, 246, 0.3)', 'rgba(236, 72, 153, 0.3)']}
                      style={StyleSheet.absoluteFill}
                    />
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={{ fontSize: 32 }}>👤</Text>
                    </View>
                  </View>
                )}

              </View>

              <View style={styles.cardOverlay}>
                {/* Centered Star Icon Overlay */}
                <View style={styles.starCircle}>
                  <Ionicons name="star" size={12} color="#FACC15" />
                </View>
              </View>

              <View style={styles.cardInfo}>
                <Text style={styles.userName} numberOfLines={1}>
                  {user.nickname || `User ${index + 1}`}
                </Text>
                {user.country && <Text style={{ fontSize: 10, color: '#ccc' }}>{user.country}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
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
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  tabButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  activeTabButton: {
    backgroundColor: '#22C55E', // Green-500
  },
  tabText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: 'white',
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 12,
  },
  horizontalScroll: {
    gap: 12,
    paddingRight: 20,
  },
  countryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: 'hidden',
    gap: 8,
  },
  flagEmoji: {
    fontSize: 18,
  },
  countryName: {
    color: 'white',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardContainer: {
    width: (width - 40 - 15) / 2,
    height: 220,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    position: 'relative',
  },
  cardImagePlaceholder: {
    height: 170,
    width: '100%',
    // borderTopLeftRadius: 16,
    // borderTopRightRadius: 16,
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  starCircle: {
    // Just illustrating the star icon from the design
  },
  cardInfo: {
    padding: 10,
  },
  userName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default CountryScreen;
