import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, ScrollView, SafeAreaView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');
const COLUMN_count = 2;
const ITEM_WIDTH = (width - 48) / COLUMN_count; // 24px padding on each side? No, px-5 is 20px. 
// Web used px-5 which is 20px. Total horizontal padding 40px. gap-4 which is 16px.
// Total space = width - 40. Items = 2. Space between = 16.
// Item width = (width - 40 - 16) / 2.

interface MultiScreenProps {
  navigation: any;
}

import liveService from '../../services/live.service';

const MultiScreen: React.FC<MultiScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Multi');
  const [liveStreams, setLiveStreams] = useState<any[]>([]);

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    try {
      const streams = await liveService.getActiveStreams('MULTI');
      setLiveStreams(streams.map(s => ({
        id: s.id,
        name: s.host.nickname,
        location: 'Unknown',
        image: require('../../../assets/image1.png'),
        viewers: s.viewers,
        userId: s.host.id,
        isLive: true,
        sentiment: s.title
      })));
    } catch (e) {
      console.error(e);
    }
  };




  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Party room') {
      navigation.navigate('PartyRoom');
    } else if (tab === 'PK') {
      navigation.navigate('PK');
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('LiveStreaming')}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.cardImage} resizeMode="cover" />

        {/* Overlays */}
        {item.sentiment && (
          <View style={styles.sentimentBadge}>
            <Text style={styles.sentimentText}>{item.sentiment}</Text>
          </View>
        )}

        {item.banner && (
          <View style={styles.bannerContainer}>
            <Text style={styles.bannerText}>{item.banner}</Text>
          </View>
        )}

        <View style={styles.viewerBadge}>
          <Text style={styles.viewerText}>{item.viewers}</Text>
        </View>

        {/* Bottom Viewer Icons */}
        <View style={styles.viewerIconsRow}>
          <View style={styles.smallIcon}>
            <Text style={styles.iconEmoji}>😊</Text>
          </View>
          <View style={[styles.smallIcon, { marginLeft: -8 }]}>
            <Text style={styles.iconEmoji}>😊</Text>
          </View>
          <View style={[styles.smallIcon, { marginLeft: -8 }]}>
            <Text style={styles.iconEmoji}>😊</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.nameEmoji}>😊</Text>
        </View>
        <Text style={styles.locationText} numberOfLines={1}>{item.location}</Text>
        <Text style={styles.userIdText}>ID: {item.userId}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Multi</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {['New', 'Explore', 'Party room', 'Multi', 'PK'].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => {
                setActiveTab(tab); // Changed from setActiveMainTab to setActiveTab
                if (tab === 'Explore') navigation.navigate('Home');
                if (tab === 'Party room') navigation.navigate('PartyRoom'); // Corrected casing to match array element
                if (tab === 'PK') navigation.navigate('PK');
              }}
              style={[
                styles.tabButton,
                activeTab === tab ? styles.tabActive : styles.tabInactive
              ]}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab ? styles.tabTextActive : styles.tabTextInactive
              ]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.countryButton}>
          <Text style={styles.flagEmoji}>🇵🇭</Text>
          <Text style={styles.countryText}>Philippines</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.permissionButton}>
          <Ionicons name="options-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={liveStreams}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.gridColumnWrapper}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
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
    color: 'white',
  },
  tabsContainer: {
    marginBottom: 16,
  },
  tabsScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabActive: {
    backgroundColor: '#4ADE80', // green-400
  },
  tabInactive: {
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
    color: 'rgba(255,255,255,0.8)',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  countryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  flagEmoji: {
    fontSize: 18,
  },
  countryText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  permissionButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Space for footer
  },
  gridColumnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    width: (width - 40 - 16) / 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 220,
    width: '100%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  sentimentBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#22C55E',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  sentimentText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bannerContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  bannerText: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  viewerBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  viewerText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  viewerIconsRow: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
  },
  smallIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  iconEmoji: {
    fontSize: 10,
  },
  cardInfo: {
    padding: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  cardName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    flex: 1,
  },
  nameEmoji: {
    fontSize: 12,
  },
  locationText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    marginBottom: 4,
  },
  userIdText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
  },
});

export default MultiScreen;
