import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface LeaderboardPageProps {
  navigation: any;
}

const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState('Host');
  const [activeTimeframe, setActiveTimeframe] = useState('Daily');

  const topThree = [
    {
      rank: 2,
      name: 'Alex Media',
      score: '15000',
      avatar: require('../../../assets/user.jpg'),
      medalColors: ['#2DD4BF', '#0D9488'] as const,
      ribbonColor: '#14B8A6',
      shieldColor: '#14B8A6',
      position: 'left'
    },
    {
      rank: 1,
      name: 'Sexy Mercy',
      score: '15000',
      avatar: require('../../../assets/user.jpg'),
      medalColors: ['#FACC15', '#CA8A04'] as const,
      ribbonColor: '#EF4444',
      shieldColor: '#EF4444',
      position: 'center',
      crown: true
    },
    {
      rank: 3,
      name: 'Savon Oliva',
      score: '15000',
      avatar: require('../../../assets/user.jpg'),
      medalColors: ['#EAB308', '#F97316'] as const,
      ribbonColor: '#A855F7',
      shieldColor: '#A855F7',
      position: 'right'
    }
  ];

  const lowerRanks = [
    { rank: 4, name: 'Jenny Wilson', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: ['🔥', '☘️'] },
    { rank: 5, name: 'Devon Lane', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: ['🔥', '☘️'] },
    { rank: 6, name: 'Robert Fox', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: ['🔥', '☘️'] },
    { rank: 7, name: 'Darlene Robertson', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: [] },
    { rank: 8, name: 'Kristin Watson', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: [], special: true },
    { rank: 9, name: 'Robert Fox', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: ['🔥', '☘️'] },
    { rank: 10, name: 'Jerome Bell', score: '15000', avatar: require('../../../assets/user.jpg'), emojis: ['🔥', '☘️'] }
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1F2937', '#111827']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <TouchableOpacity style={styles.historyButton}>
          <Ionicons name="time-outline" size={16} color="white" />
          <Text style={styles.historyText}>Last Month</Text>
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoryTabs}>
        {['Host', 'Rich', 'Gifter'].map(cat => (
          <TouchableOpacity key={cat} onPress={() => setActiveCategory(cat)}>
            <Text style={[styles.categoryText, activeCategory === cat && styles.activeCategoryText]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Timeframe Toggles */}
      <View style={styles.timeframeContainer}>
        <View style={styles.timeframeRow}>
          <TouchableOpacity
            style={[styles.timeframeBtn, activeTimeframe === 'Daily' && styles.activeTimeframeBtn]}
            onPress={() => setActiveTimeframe('Daily')}
          >
            <Text style={styles.timeframeText}>Daily</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.timeframeBtn, activeTimeframe === 'Weekly' && styles.activeTimeframeBtn]}
            onPress={() => setActiveTimeframe('Weekly')}
          >
            <Text style={styles.timeframeText}>Weekly</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Three Podium */}
        <View style={styles.podiumContainer}>
          {topThree.map((player, index) => {
            const isCenter = player.position === 'center';
            const isLeft = player.position === 'left';
            // Adjust order for visual podium: Left (2), Center (1), Right (3)
            // In flex row: Left, Center, Right.
            return (
              <View key={index} style={[styles.podiumItem, isCenter ? { marginTop: 0 } : { marginTop: 40 }]}>
                <LinearGradient
                  colors={['#FFFFFF20', '#FFFFFF00']}
                  style={[styles.medalBg, { borderColor: player.ribbonColor }]}
                >
                  {/* Crown */}
                  {player.crown && (
                    <View style={styles.crownContainer}>
                      <Ionicons name="ribbon" size={24} color="#FACC15" />
                    </View>
                  )}

                  <Image source={player.avatar} style={styles.podiumAvatar} />

                  <Text style={styles.podiumName} numberOfLines={1}>{player.name}</Text>

                  <View style={styles.scoreRow}>
                    <Ionicons name="diamond" size={12} color="#FACC15" />
                    <Text style={styles.scoreText}>{player.score}</Text>
                  </View>

                  <View style={[styles.rankBadge, { backgroundColor: player.ribbonColor }]}>
                    <Text style={styles.rankText}>#{player.rank}</Text>
                  </View>

                </LinearGradient>
              </View>
            );
          })}
        </View>

        {/* Lower Ranks List */}
        <View style={styles.listContainer}>
          {lowerRanks.map((player, index) => (
            <Animated.View
              entering={FadeInUp.delay(index * 100).duration(400)}
              key={index}
              style={styles.listItem}
            >
              <View style={styles.rankCircle}>
                <Text style={styles.listRankText}>{player.rank}</Text>
              </View>

              <View style={[styles.listAvatarContainer, player.special && styles.specialAvatarBorder]}>
                <Image source={player.avatar} style={styles.listAvatar} />
              </View>

              <View style={styles.listInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.listName}>{player.name}</Text>
                  {player.emojis.map((e, i) => <Text key={i} style={{ fontSize: 12, marginLeft: 4 }}>{e}</Text>)}
                </View>
                <View style={styles.scoreRow}>
                  <Ionicons name="diamond" size={12} color="#FACC15" />
                  <Text style={styles.listScore}>{player.score}</Text>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  historyText: {
    color: 'white',
    fontSize: 12,
  },
  categoryTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 16,
  },
  categoryText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#4ADE80', // Green-400
    fontWeight: 'bold',
  },
  timeframeContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  timeframeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  timeframeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#374151', // Gray-700
  },
  activeTimeframeBtn: {
    backgroundColor: '#4B5563', // Gray-600 (slightly lighter/active state visual differnece)
  },
  timeframeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: 50,
  },
  podiumContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 30,
    height: 200,
    alignItems: 'flex-end',
    paddingHorizontal: 20,
  },
  podiumItem: {
    width: width * 0.25,
    alignItems: 'center',
  },
  medalBg: {
    width: '100%',
    height: 140, // Height of the card
    borderRadius: 50, // Pill shape
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  crownContainer: {
    position: 'absolute',
    top: -24,
  },
  podiumAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'white',
  },
  podiumName: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  scoreText: {
    color: 'white',
    fontSize: 10,
  },
  rankBadge: {
    position: 'absolute',
    bottom: -10,
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 10,
  },
  rankText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  listContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 12,
  },
  rankCircle: {
    width: 32,
    height: 32,
    backgroundColor: '#374151',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  listRankText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  listAvatarContainer: {
    marginRight: 12,
  },
  listAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  specialAvatarBorder: {
    borderWidth: 2,
    borderColor: '#FACC15',
    borderRadius: 22, // slightly larger to contain border
    padding: 1,
  },
  listInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  listName: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  listScore: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default LeaderboardPage;
