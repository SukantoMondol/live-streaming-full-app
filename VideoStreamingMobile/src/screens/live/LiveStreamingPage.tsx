import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, StyleSheet, Dimensions, ImageBackground, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';

const { width, height } = Dimensions.get('window');

import liveService from '../../services/live.service';

interface LiveStreamingPageProps {
  navigation: any;
  route: any;
}

const LiveStreamingPage: React.FC<LiveStreamingPageProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState('');
  const stream = route.params?.stream;

  const handleEndStream = async () => {
    try {
      if (stream?.id) {
        await liveService.endStream(stream.id);
      }
    } catch (error) {
      console.error("Error ending stream:", error);
    } finally {
      navigation.navigate('Home');
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <ImageBackground
        source={require('../../../assets/proton.png')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* Host Information Bar (Top Left) */}
        <View style={[styles.hostInfoContainer, { top: insets.top + 10 }]}>
          <BlurView intensity={20} tint="dark" style={styles.hostInfoBlur}>
            <View style={styles.hostAvatarBorder}>
              <Image source={require('../../../assets/image1.png')} style={styles.hostAvatar} />
            </View>
            <View style={styles.hostTexts}>
              <Text style={styles.hostName}>{stream?.host?.nickname || 'Host'}</Text>
              <Text style={styles.hostId}>ID: {stream?.host?.id?.slice(0, 8) || 'Unknown'}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Ionicons name="add" size={16} color="white" />
            </TouchableOpacity>
          </BlurView>
        </View>

        {/* Top Right Controls */}
        <View style={[styles.topRightControls, { top: insets.top + 10 }]}>
          <View style={styles.viewersContainer}>
            <View style={[styles.viewerAvatar, { zIndex: 3 }]}>
              <Image source={require('../../../assets/image1.png')} style={styles.avatarImg} />
            </View>
            <View style={[styles.viewerAvatar, { zIndex: 2, marginLeft: -10 }]}>
              <Image source={require('../../../assets/image2.png')} style={styles.avatarImg} />
            </View>
            <View style={[styles.viewerCount, { zIndex: 1, marginLeft: -10 }]}>
              <Text style={styles.countText}>+{stream?.viewers || 0}</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleEndStream}
            style={styles.closeButton}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Stats Row (Below Host Info) */}
        <View style={[styles.statsRow, { top: insets.top + 60 }]}>
          <BlurView intensity={20} tint="dark" style={styles.statBadge}>
            <Text style={styles.coinIcon}>$</Text>
            <Text style={styles.statText}>50k</Text>
          </BlurView>

          <BlurView intensity={20} tint="dark" style={[styles.statBadge, { backgroundColor: 'rgba(124, 58, 237, 0.6)' }]}>
            <Text style={styles.statText}>00/00/00</Text>
          </BlurView>
        </View>

        {/* Main Overlay Panel (Glassmorphism) */}
        <View style={[styles.mainOverlay, { top: insets.top + 110 }]}>
          <LinearGradient
            colors={['rgba(34, 197, 94, 0.3)', 'rgba(251, 146, 60, 0.3)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.overlayGradient}
          >
            {/* Top Row */}
            <View style={styles.overlayTopRow}>
              <View style={styles.levelBadge}>
                <View style={styles.diamondIcon}>
                  <Ionicons name="diamond" size={12} color="white" />
                </View>
                <Text style={styles.levelText}>Level 1</Text>
              </View>

              <Text style={styles.timerText}>0/60 Min</Text>

              <View style={styles.rateContainer}>
                <Text style={styles.yellowSymbol}>$</Text>
                <Text style={styles.rateText}>1000/H</Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { width: '0%' }]} />
              <View style={styles.progressContent}>
                <Text style={styles.yellowSymbol}>$</Text>
                <Text style={styles.progressText}>0 / 100000</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Chat Area Placeholder (Transparent) */}
        <ScrollView style={styles.chatArea} showsVerticalScrollIndicator={false}>
          {/* Messages would go here */}
          {/* Example Message */}
          <View style={styles.chatMessage}>
            <Text style={styles.chatUser}>System:</Text>
            <Text style={styles.chatContent}>Welcome to the live stream! Please follow our community guidelines.</Text>
          </View>
        </ScrollView>

        {/* Bottom Interaction Bar */}
        <View style={[styles.bottomBar, { paddingBottom: 100 }]}>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Say Hi..."
              placeholderTextColor="#9CA3AF"
              style={styles.input}
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity>
              <Text style={styles.emojiIcon}>😊</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.pkButton}>
            <Text style={styles.pkText}>PK</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.gridButton}
            onPress={() => navigation.navigate('VideoCallTools')}
          >
            <Ionicons name="grid" size={20} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.giftButton}>
            <Ionicons name="gift" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
          <FooterBar />
        </View>

      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  hostInfoContainer: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
  },
  hostInfoBlur: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(74, 222, 128, 0.5)', // green-400 equivalent
    overflow: 'hidden',
  },
  hostAvatarBorder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#4ADE80',
    overflow: 'hidden',
  },
  hostAvatar: {
    width: '100%',
    height: '100%',
  },
  hostTexts: {
    marginLeft: 8,
    marginRight: 8,
  },
  hostName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  hostId: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  followButton: {
    backgroundColor: '#22C55E',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  topRightControls: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  viewersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'white',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  viewerCount: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(75, 85, 99, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'white',
  },
  countText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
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
    position: 'absolute',
    left: 16,
    flexDirection: 'row',
    gap: 8,
    zIndex: 10,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(34, 197, 94, 0.6)', // green-500
    overflow: 'hidden',
    gap: 4,
  },
  coinIcon: {
    color: '#FACC15', // yellow-400
    fontSize: 16,
    fontWeight: 'bold',
  },
  statText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  mainOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  overlayGradient: {
    padding: 16,
  },
  overlayTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  diamondIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  timerText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  yellowSymbol: {
    color: '#FACC15',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rateText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    height: 32,
    backgroundColor: 'rgba(34, 197, 94, 0.5)',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#22C55E',
  },
  progressContent: {
    position: 'absolute',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  progressText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatArea: {
    position: 'absolute',
    bottom: 180,
    left: 16,
    right: 100, // Leave space for right-side actions if any
    height: 200,
  },
  chatMessage: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  chatUser: {
    color: '#FACC15',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  chatContent: {
    color: 'white',
    fontSize: 12,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 12,
    // background gradient if needed, but transparent for now
  },
  inputContainer: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 14,
  },
  emojiIcon: {
    fontSize: 20,
  },
  pkButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EC4899', // pink-500
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F472B6',
  },
  pkText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  gridButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3B82F6', // blue-500
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#60A5FA',
  },
  giftButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F59E0B', // amber-500
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default LiveStreamingPage;
