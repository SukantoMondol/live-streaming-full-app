import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FooterBar from '../../components/FooterBar';
import liveService, { LiveStream } from '../../services/live.service';

const { width } = Dimensions.get('window');

interface LiveDataPageProps {
  navigation: any;
}

interface Session {
  title: string;
  time: string;
  duration: string;
  viewers: number;
}

interface LiveStats {
  totalTime: string;
  totalViewers: number;
  avgViewers: number;
}

const LiveDataPage: React.FC<LiveDataPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [recentSessions, setRecentSessions] = useState<Session[]>([]);
  const [stats, setStats] = useState<LiveStats>({ totalTime: '0h', totalViewers: 0, avgViewers: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user && user.id) {
          const streams: LiveStream[] = await liveService.getHostStreams(user.id);

          setRecentSessions(streams.map(s => ({
            title: s.title,
            time: s.startedAt,
            duration: '1h', // Placeholder until backend sends duration
            viewers: s.viewers
          })));

          // Calculate stats
          const totalViewers = streams.reduce((acc, curr) => acc + curr.viewers, 0);
          setStats({
            totalTime: `${streams.length}h`,
            totalViewers,
            avgViewers: streams.length ? Math.floor(totalViewers / streams.length) : 0
          });
        }
      }
    } catch (e) {
      console.error('Error loading live data:', e);
    }
  };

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
        <Text style={styles.headerTitle}>Live Data</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 100 }]}>
        {/* Stats Overview */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Live Time</Text>
            <Text style={styles.statValue}>{stats.totalTime}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Viewers</Text>
            <Text style={styles.statValue}>{stats.totalViewers}</Text>
          </View>
        </View>

        {/* Live Sessions */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Live Sessions</Text>
          <View>
            {recentSessions.map((session, index) => (
              <View key={index} style={[styles.sessionRow, index !== recentSessions.length - 1 && styles.borderBottom]}>
                <View>
                  <Text style={styles.sessionTitle}>{session.title}</Text>
                  <Text style={styles.sessionTime}>{new Date(session.time).toLocaleDateString()} {new Date(session.time).toLocaleTimeString()}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.sessionDuration}>{session.duration}</Text>
                  <Text style={styles.sessionViewers}>{session.viewers} viewers</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Performance Metrics */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Performance Metrics</Text>
          <View style={styles.metricsContainer}>
            {/* Average Viewers */}
            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Text style={styles.metricLabel}>Average Viewers</Text>
                <Text style={styles.metricValue}>{stats.avgViewers}</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '77%', backgroundColor: '#3B82F6' }]} />
              </View>
            </View>

            {/* Engagement Rate */}
            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Text style={styles.metricLabel}>Engagement Rate</Text>
                <Text style={styles.metricValue}>85%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '85%', backgroundColor: '#22C55E' }]} />
              </View>
            </View>

            {/* Gifts Received */}
            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Text style={styles.metricLabel}>Gifts Received</Text>
                <Text style={styles.metricValue}>1,234</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '90%', backgroundColor: '#A855F7' }]} />
              </View>
            </View>
          </View>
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
    backgroundColor: 'white',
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
  content: {
    paddingHorizontal: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statLabel: {
    color: '#4B5563',
    fontSize: 14,
    marginBottom: 8,
  },
  statValue: {
    color: 'black',
    fontSize: 24,
    fontWeight: 'bold',
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 16,
  },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sessionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
  },
  sessionTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  sessionDuration: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
  },
  sessionViewers: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  metricsContainer: {
    gap: 16,
  },
  metricItem: {
    width: '100%',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metricLabel: {
    color: '#4B5563',
    fontSize: 14,
  },
  metricValue: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});

export default LiveDataPage;
