import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';
import FooterBar from '../../components/FooterBar';
import { authService } from '../../services/auth.service';
import { User } from '../../services/user.service';

const { width } = Dimensions.get('window');

interface HostLevelPageProps {
  navigation: any;
}

const HostLevelPage: React.FC<HostLevelPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Wealth level');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error(error);
    }
  };

  const currentLevel = user?.level || 1;
  const nextLevelXp = (currentLevel + 1) * 1000;
  const currentXp = user?.xp || 0;
  const progress = Math.min(Math.max(currentXp / nextLevelXp, 0), 1);
  const progressPercent = Math.round(progress * 100);

  const levels = [
    { level: 1, badge: '01', colors: ['#F97316', '#A855F7'] as const, badgeColor: '#F97316' },
    { level: 5, badge: '05', colors: ['#60A5FA', '#EC4899'] as const, badgeColor: '#3B82F6' },
    { level: 11, badge: '11', colors: ['#EF4444', '#60A5FA'] as const, badgeColor: '#EF4444' },
    { level: 21, badge: '21', colors: ['#EAB308', '#2563EB'] as const, badgeColor: '#EAB308' },
    { level: 31, badge: '31', colors: ['#F97316', '#9333EA'] as const, badgeColor: '#F97316' },
    { level: 41, badge: '41', colors: ['#60A5FA', '#EAB308'] as const, badgeColor: '#3B82F6' },
    { level: 51, badge: '51', colors: ['#EAB308', '#EF4444'] as const, badgeColor: '#EAB308' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#4C1D95', '#1E3A8A'] as const} // Purple to Blue
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.tabContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('RichLevelPage')} style={styles.tabButton}>
            <Text style={styles.inactiveTabText}>Rich level</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveTab('Wealth level')} style={styles.tabButton}>
            <Text style={[styles.tabText, activeTab === 'Wealth level' ? styles.activeTabText : styles.inactiveTabText]}>
              Wealth level
            </Text>
            {activeTab === 'Wealth level' && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        </View>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Host Level Card */}
        <View style={styles.cardContainer}>
          <LinearGradient
            colors={['#6B21A8', '#7C3AED'] as const} // Deep purple
            style={styles.levelCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {/* Decorative Circles */}
            <View style={[styles.decorativeCircle, { top: -20, left: -20, width: 100, height: 100, opacity: 0.1 }]} />
            <View style={[styles.decorativeCircle, { bottom: -30, right: -10, width: 120, height: 120, opacity: 0.1 }]} />

            <View style={styles.levelHeader}>
              <Text style={styles.levelTitle}>LV.{currentLevel}</Text>
              <View style={styles.userInfo}>
                <View style={styles.avatarContainer}>
                  <Ionicons name="star" size={24} color="#D97706" />
                </View>
                <Text style={styles.userName}>{user?.nickname || 'User'}</Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelBadgeText}>{currentLevel}</Text>
                </View>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBarBg}>
                <LinearGradient
                  colors={['#A855F7', '#C084FC'] as const}
                  style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <View style={styles.progressLabel}>
                    <Text style={styles.progressLabelText}>{progressPercent}%</Text>
                  </View>
                </LinearGradient>
              </View>
            </View>

            <View style={styles.expRow}>
              <Text style={styles.expText}>Current Exp: {currentXp}</Text>
              <Text style={styles.expText}>Upgrade: {currentXp}/{nextLevelXp}</Text>
            </View>

          </LinearGradient>
        </View>

        {/* Info Cards */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>What are Host levels?</Text>
            <Text style={styles.infoDesc}>Host level: According to the number of gifts and coins you get, 1 Coin = 1 Experience Value.</Text>
          </View>
        </View>

        {/* Level Grid */}
        <View style={styles.gridContainer}>
          {levels.map((item, index) => (
            <Animated.View
              key={index}
              entering={FadeInUp.delay(index * 50)}
            >
              <LinearGradient
                colors={item.colors}
                style={[styles.gridItem, currentLevel >= item.level && { borderColor: 'white', borderWidth: 2 }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={[styles.gridBadge, { backgroundColor: item.badgeColor }]}>
                  <Text style={styles.gridBadgeText}>{item.badge}</Text>
                </View>
                <Text style={styles.gridLevelText}>Lv. {item.level}</Text>
              </LinearGradient>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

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
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  tabButton: {
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: 'white',
  },
  inactiveTabText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  },
  activeIndicator: {
    height: 2,
    backgroundColor: 'white',
    width: '100%',
    marginTop: 4,
  },
  cardContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  levelCard: {
    borderRadius: 20,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeCircle: {
    position: 'absolute',
    backgroundColor: 'white',
    borderRadius: 100,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  levelTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEF08A', // Yellow/Gold
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  levelBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#9CA3AF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 5,
    marginBottom: 20,
  },
  progressBarBg: {
    flex: 1,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    justifyContent: 'center',
  },
  progressLabel: {
    position: 'absolute',
    right: 0,
    backgroundColor: 'white',
    paddingHorizontal: 6,
    borderRadius: 10,
    marginRight: 2,
  },
  progressLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'black',
  },
  expRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expText: {
    color: 'white',
    fontSize: 12,
  },
  infoContainer: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 8,
  },
  infoDesc: {
    fontSize: 12,
    color: 'black',
    lineHeight: 18,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: (width - 40 - 36) / 4, // 4 columns
    aspectRatio: 0.8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  gridBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  gridBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  gridLevelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default HostLevelPage;
