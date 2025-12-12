import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

interface PKScreenProps {
  navigation: any;
}

import liveService, { LiveStream } from '../../services/live.service';

const PKScreen: React.FC<PKScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Pk');
  const [pkBattles, setPkBattles] = useState<any[]>([]);

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    try {
      const streams = await liveService.getActiveStreams('PK');
      // Transform streams to match UI expectations if necessary, or update UI to use Stream interface
      // For now, mapping to existing structure or handling empty
      setPkBattles(streams.map(s => ({
        id: s.id,
        leftUser: { name: s.host.nickname, image: require('../../../assets/image1.png'), score: 0, userId: s.host.id },
        rightUser: { name: 'Opponent', image: require('../../../assets/image2.png'), score: 0, userId: '999' }
      })));
    } catch (e) {
      console.error(e);
    }
  };

  const mainTabs = ['New', 'Explore', 'Party room', 'Multi', 'Pk'];

  // Mock data as fallback if backend empty



  const calculatePercentage = (score1: number, score2: number) => {
    const total = score1 + score2;
    if (total === 0) return 50;
    return (score1 / total) * 100;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* content container to center roughly */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        {/* Navigation Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
          {mainTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => {
                setActiveTab(tab);
                if (tab === 'Explore') navigation.navigate('Home');
                if (tab === 'Party room') navigation.navigate('PartyRoom');
                if (tab === 'Multi') navigation.navigate('Multi');
              }}
              style={[
                styles.tabItem,
                activeTab === tab ? styles.tabItemActive : styles.tabItemInactive
              ]}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab ? styles.tabTextActive : styles.tabTextInactive
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 120 }}>
        {pkBattles.map((battle) => {
          const leftPercentage = calculatePercentage(battle.leftUser.score, battle.rightUser.score);
          const rightPercentage = calculatePercentage(battle.rightUser.score, battle.leftUser.score);

          return (
            <View key={battle.id} style={styles.card}>
              {/* Top Row: Users & VS */}
              <View style={styles.battleHeader}>
                {/* Left User */}
                <View style={styles.userContainer}>
                  <Image source={battle.leftUser.image} style={styles.userAvatar} />
                  <Text style={styles.userName} numberOfLines={1}>{battle.leftUser.name}</Text>
                </View>

                {/* VS Center */}
                <View style={styles.vsContainer}>
                  <Text style={styles.vsText}>VS</Text>
                  <View style={styles.vsIconWrapper}>
                    <Ionicons name="flash" size={16} color="#A855F7" />
                  </View>
                </View>

                {/* Right User */}
                <View style={styles.userContainer}>
                  <Image source={battle.rightUser.image} style={styles.userAvatar} />
                  <Text style={styles.userName} numberOfLines={1}>{battle.rightUser.name}</Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressBarBg}>
                <View
                  style={[
                    styles.progressFillLeft,
                    { width: `${leftPercentage}%` }
                  ]}
                />
                <View
                  style={[
                    styles.progressFillRight,
                    { width: `${rightPercentage}%` }
                  ]}
                />
              </View>

              {/* Scores */}
              <View style={styles.scoresRow}>
                <View style={styles.scoreItem}>
                  <Ionicons name="flame" size={16} color="#EF4444" />
                  <Text style={styles.scoreText}>{battle.leftUser.score.toLocaleString()}</Text>
                </View>
                <View style={styles.scoreItem}>
                  <Text style={styles.scoreText}>{battle.rightUser.score.toLocaleString()}</Text>
                  <Ionicons name="trophy" size={16} color="#EAB308" />
                </View>
              </View>

            </View>
          );
        })}
      </ScrollView>


      <FooterBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  header: {
    paddingBottom: 16,
  },
  tabsContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tabItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tabItemActive: {
    backgroundColor: '#22C55E', // green-500
    borderWidth: 1,
    borderColor: '#4ADE80',
  },
  tabItemInactive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: 'white',
  },
  tabTextInactive: {
    color: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  battleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  userContainer: {
    flex: 1,
    alignItems: 'center',
  },
  userAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
  },
  userName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    maxWidth: '100%',
  },
  vsContainer: {
    paddingHorizontal: 12,
    alignItems: 'center',
    position: 'relative',
  },
  vsText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1F2937',
    fontStyle: 'italic',
  },
  vsIconWrapper: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -8 }, { translateY: -8 }],
    opacity: 0.2,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  progressFillLeft: {
    backgroundColor: '#EF4444',
    height: '100%',
  },
  progressFillRight: {
    backgroundColor: '#A855F7',
    height: '100%',
  },
  scoresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  }

});

export default PKScreen;
