import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, ScrollView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

interface PartyRoomScreenProps {
  navigation: any;
}

import liveService from '../../services/live.service';

const PartyRoomScreen: React.FC<PartyRoomScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeMainTab, setActiveMainTab] = useState('Party Room');
  const [activeSubTab, setActiveSubTab] = useState('Popular');
  const [audioRooms, setAudioRooms] = useState<any[]>([]);

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    try {
      const streams = await liveService.getActiveStreams('PARTY');
      setAudioRooms(streams.map(s => ({
        name: s.host.nickname,
        title: s.title,
        points: s.viewers,
        gradient: ['#EF4444', '#F9A8D4'],
        userId: s.host.id,
        id: s.id
      })));
    } catch (e) {
      console.error(e);
    }
  };

  const mainTabs = ['New', 'Explore', 'Party Room', 'Multi', 'PK'];
  const subTabs = ['Global', 'Popular', 'Friend'];




  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Image source={require('../../../assets/image1.png')} style={styles.headerAvatar} />
        </TouchableOpacity>

        <View style={styles.headerTabs}>
          <Text style={[styles.headerTabText, styles.headerTextActive]}>Following</Text>
          <Text style={[styles.headerTabText, styles.headerTextActive]}>Friends</Text>
          <Text style={[styles.headerTabText, styles.headerTextDim]}>Discover</Text>
        </View>

        <View style={styles.headerIcons}>
          <Ionicons name="search" size={24} color="white" />
          <Ionicons name="notifications" size={24} color="white" />
        </View>
      </View>

      {/* Main Tab Navigation */}
      <View style={styles.mainTabScrollContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mainTabContent}>
          {mainTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => {
                setActiveMainTab(tab);
                // Placeholder navigation logic
                if (tab === 'Explore') navigation.navigate('Home');
                if (tab === 'Multi') navigation.navigate('Multi');
                if (tab === 'PK') navigation.navigate('PK');
              }}
              style={[
                styles.mainTabItem,
                activeMainTab === tab && styles.mainTabItemActive
              ]}
            >
              <Text style={[
                styles.mainTabText,
                activeMainTab === tab ? styles.mainTabTextActive : styles.mainTabTextInactive
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sub Tab Navigation */}
      <View style={styles.subTabContainer}>
        {subTabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveSubTab(tab)}
            style={[
              styles.subTabItem,
              activeSubTab === tab ? styles.subTabActive : styles.subTabInactive
            ]}
          >
            <Text style={[
              styles.subTabText,
              activeSubTab === tab ? styles.subTabTextActive : styles.subTabTextInactive
            ]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Audio Rooms List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {audioRooms.map((room) => (
          <TouchableOpacity
            key={room.id}
            style={styles.roomCardContainer}
            onPress={() => navigation.navigate('AudioPartyRoomPage')} // Navigate to the page we built earlier
          >
            <LinearGradient
              // @ts-ignore
              colors={room.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.roomCard}
            >
              <View style={styles.roomAvatarContainer}>
                <Image source={require('../../../assets/image1.png')} style={styles.roomAvatar} />
              </View>

              <View style={styles.roomInfo}>
                <Text style={styles.roomName}>{room.name}</Text>
                <Text style={styles.roomTitle}>{room.title}</Text>
                <Text style={styles.roomId}>ID: {room.userId}</Text>
              </View>

              <View style={styles.pointsBadge}>
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark" size={10} color="white" />
                </View>
                <Text style={styles.pointsText}>{room.points}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Floating Live Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('LiveSetup')}
      >
        <LinearGradient
          colors={['#4ADE80', '#3B82F6']}
          style={styles.fabGradient}
        >
          <Ionicons name="videocam" size={24} color="white" />
          <Text style={styles.fabText}>Live</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Footer */}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'white',
  },
  headerTabs: {
    flexDirection: 'row',
    gap: 16,
  },
  headerTabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerTextActive: {
    color: 'white',
    borderBottomWidth: 2,
    borderBottomColor: 'white',
    paddingBottom: 4,
  },
  headerTextDim: {
    color: 'rgba(255,255,255,0.6)',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  mainTabScrollContainer: {
    marginBottom: 16,
  },
  mainTabContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  mainTabItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  mainTabItemActive: {
    backgroundColor: '#DCFCE7', // green-100
    borderWidth: 1,
    borderColor: '#4ADE80',
  },
  mainTabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  mainTabTextActive: {
    color: '#15803D', // green-700
  },
  mainTabTextInactive: {
    color: 'white',
  },
  subTabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  subTabItem: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  subTabActive: {
    // Since RN doesn't support linear gradient as prop here easily without wrapper, 
    // we'll approximate with flat color or use a wrapper. 
    // For simplicity/perf in tabs, using solid fallback or wrapper component is ok.
    // Replicating gradient text look is hard without mask.
    backgroundColor: '#F97316',
  },
  subTabInactive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  subTabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  subTabTextActive: {
    color: 'white',
  },
  subTabTextInactive: {
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  roomCardContainer: {
    marginBottom: 12,
    borderRadius: 16,
    // shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  roomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  roomAvatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  roomAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  roomInfo: {
    flex: 1,
  },
  roomName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black', // Original design had dark text on these cards
  },
  roomTitle: {
    fontSize: 12,
    color: '#4B5563',
  },
  roomId: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  checkIcon: {
    width: 16,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pointsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    zIndex: 10,
    // shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default PartyRoomScreen;
