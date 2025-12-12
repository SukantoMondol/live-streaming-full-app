import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width, height } = Dimensions.get('window');

interface VideoFeedPageProps {
  navigation: any;
}

const VideoFeedPage: React.FC<VideoFeedPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Video');
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <View style={styles.container}>
      {/* Background Video Placeholder */}
      <Image
        source={require('../../../assets/background.png')}
        style={styles.backgroundVideo}
        resizeMode="cover"
      />
      {/* Overlay Gradient for visibility */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.6)']}
        style={StyleSheet.absoluteFill}
      />

      {/* Top Navigation */}
      <View style={[styles.topNav, { top: insets.top + 10 }]}>
        <View style={styles.tabs}>
          <TouchableOpacity onPress={() => setActiveTab('Follow')}>
            <Text style={[styles.tabText, activeTab === 'Follow' && styles.activeTabText]}>Follow</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity onPress={() => setActiveTab('Video')}>
            <Text style={[styles.tabText, activeTab === 'Video' && styles.activeTabText]}>Video</Text>
            {activeTab === 'Video' && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity onPress={() => setActiveTab('Square')}>
            <Text style={[styles.tabText, activeTab === 'Square' && styles.activeTabText]}>Square</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.searchBtn}>
          <Ionicons name="search" size={24} color="#A855F7" />
        </TouchableOpacity>
      </View>

      {/* Right Side Actions */}
      <View style={styles.rightActions}>
        <View style={styles.profileAction}>
          <View style={styles.avatarBorder}>
            <Image source={require('../../../assets/user.jpg')} style={styles.avatar} />
          </View>
          {!isFollowing && (
            <TouchableOpacity style={styles.plusBadge} onPress={() => setIsFollowing(true)}>
              <Ionicons name="add" size={12} color="white" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconCircle, { backgroundColor: '#EF4444' }]}>
            <Ionicons name="heart" size={24} color="white" />
          </View>
          <Text style={styles.actionText}>8.5k</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <LinearGradient
            colors={['#8B5CF6', '#F97316', '#EC4899']}
            style={styles.iconCircle}
          >
            <Ionicons name="filter" size={20} color="white" />
          </LinearGradient>
          <Text style={styles.actionText}>Filter</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <Ionicons name="share-social" size={24} color="white" />
          </View>
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconCircle, { backgroundColor: '#9333EA' }]}>
            <Ionicons name="gift" size={24} color="white" />
          </View>
          <Text style={styles.actionText}>Gift</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Info */}
      <View style={[styles.bottomInfo, { bottom: 100 }]}>
        <Text style={styles.username}>@dishi_007</Text>
        <Text style={styles.description}>but share cant #foryou</Text>
        <Text style={styles.hashtags}>#snapyourlife</Text>
      </View>

      {/* Footer */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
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
  backgroundVideo: {
    width: width,
    height: height,
    position: 'absolute',
  },
  topNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  tabText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    fontWeight: '600',
  },
  activeTabText: {
    color: 'white',
    fontWeight: 'bold',
  },
  activeIndicator: {
    height: 2,
    backgroundColor: '#4ADE80',
    width: '100%',
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  searchBtn: {
    position: 'absolute',
    right: 20,
  },
  rightActions: {
    position: 'absolute',
    right: 16,
    bottom: 120,
    alignItems: 'center',
    gap: 20,
  },
  profileAction: {
    marginBottom: 10,
  },
  avatarBorder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'white',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  plusBadge: {
    position: 'absolute',
    bottom: -10,
    left: 15,
    width: 20,
    height: 20,
    backgroundColor: '#A855F7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtn: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
  },
  bottomInfo: {
    position: 'absolute',
    left: 16,
    zIndex: 40,
  },
  username: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  hashtags: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default VideoFeedPage;
