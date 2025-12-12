import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, ImageBackground, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

interface VideoCallToolsPageProps {
  navigation: any;
}

const VideoCallToolsPage: React.FC<VideoCallToolsPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const roomTools = [
    { name: 'Share', icon: 'share-outline', color: '#4B5563', iconColor: '#60A5FA' },
    { name: 'Flip Camera', icon: 'camera-reverse-outline', color: '#4B5563', iconColor: '#FCD34D' },
    { name: 'Sticker', icon: 'happy-outline', color: '#4B5563', iconColor: '#F97316', isEmoji: true, emoji: '🦊' },
    { name: 'Micro', icon: 'mic-outline', color: '#4B5563', iconColor: 'white' },
  ];

  const otherTools = [
    { name: 'Filter', icon: 'color-filter-outline', color: '#4B5563', iconColor: 'white' },
    { name: 'Live Time', icon: 'time-outline', color: '#4B5563', iconColor: 'white', badge: 'LIVE' },
    { name: 'Private Call', icon: 'call-outline', color: '#4B5563', iconColor: '#F87171', badge: 'ON', badgeColor: '#22C55E' },
    { name: 'Admin', icon: 'person-circle-outline', color: '#4B5563', iconColor: 'white' },
  ];

  const games = [
    { name: 'Talk Guess', icon: 'chatbubbles-outline', color: '#4B5563', iconColor: 'white', isEmoji: true, emoji: '🐱' },
    { name: 'Draw Guess', icon: 'brush-outline', color: '#4B5563', iconColor: 'white', badge: 'DRAW', badgeColor: 'orange' },
    { name: 'Digit-Bomb', icon: 'hourglass-outline', color: '#4B5563', iconColor: 'white', isEmoji: true, emoji: '💣' },
    { name: 'To Be Honest', icon: 'alert-circle-outline', color: '#4B5563', iconColor: 'white', badge: '!', badgeColor: 'white', badgeTextColor: 'black' },
    { name: 'Clap at 7', icon: 'hand-left-outline', color: '#4B5563', iconColor: 'white', isEmoji: true, emoji: '👏' },
  ];

  return (
    <View style={styles.container}>
      {/* Background Video Feed Placeholder */}
      <ImageBackground
        source={require('../../../assets/image1.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.8)']}
          style={StyleSheet.absoluteFill}
        />

        {/* Top Controls */}
        <View style={[styles.topControls, { paddingTop: insets.top + 10 }]}>
          {/* Host Info */}
          <View>
            <View style={[styles.hostCapsule, { backgroundColor: 'rgba(34, 197, 94, 0.8)' }]}>
              <Image source={require('../../../assets/image2.png')} style={styles.hostAvatar} />
              <View>
                <Text style={styles.hostName}>Wamiqa J..</Text>
                <Text style={styles.hostId}>ID: 7205215</Text>
              </View>
            </View>
            <View style={[styles.currencyCapsule, { backgroundColor: 'rgba(34, 197, 94, 0.8)' }]}>
              <Text>🪙</Text>
              <Text style={styles.currencyText}>50k</Text>
            </View>
          </View>

          {/* Participants & Close */}
          <View style={styles.rightControls}>
            <View style={styles.participantRow}>
              {[1, 2].map((_, i) => (
                <Image key={i} source={require('../../../assets/image1.png')} style={styles.participantAvatar} />
              ))}
              <View style={styles.moreCount}>
                <Text style={styles.moreCountText}>+98</Text>
              </View>
            </View>

            <View style={styles.windowControls}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.minimizeBtn}>
                <Text style={styles.minimizeText}>W</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Sheet Overlay */}
        <View style={styles.bottomSheet}>
          <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={styles.bottomContent}>

            {/* Room Tools */}
            <Text style={styles.sectionTitle}>Room Tools</Text>
            <View style={styles.gridContainer}>
              {roomTools.map((tool, index) => (
                <TouchableOpacity key={index} style={styles.toolItem}>
                  <View style={styles.iconCircle}>
                    {tool.isEmoji ? (
                      <Text style={{ fontSize: 24 }}>{tool.emoji}</Text>
                    ) : (
                      <Ionicons name={tool.icon as any} size={24} color={tool.iconColor} />
                    )}
                  </View>
                  <Text style={styles.toolName}>{tool.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Other Tools */}
            <Text style={styles.sectionTitle}>Other Tools</Text>
            <View style={styles.gridContainer}>
              {otherTools.map((tool, index) => (
                <TouchableOpacity key={index} style={styles.toolItem}>
                  <View style={styles.iconCircle}>
                    {tool.badge === 'LIVE' ? (
                      <View style={[styles.badgeContainer, { backgroundColor: '#3B82F6' }]}>
                        <Text style={styles.badgeTextSmall}>LIVE</Text>
                      </View>
                    ) : (
                      <Ionicons name={tool.icon as any} size={24} color={tool.iconColor} />
                    )}
                    {tool.badge === 'ON' && (
                      <View style={[styles.statusBadge, { backgroundColor: tool.badgeColor }]}>
                        <Text style={styles.statusBadgeText}>ON</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.toolName}>{tool.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Games */}
            <Text style={styles.sectionTitle}>Games</Text>
            <View style={styles.gridContainer}>
              {games.map((tool, index) => (
                <TouchableOpacity key={index} style={styles.toolItem}>
                  <View style={styles.iconCircle}>
                    {tool.isEmoji ? (
                      <Text style={{ fontSize: 24 }}>{tool.emoji}</Text>
                    ) : tool.badge ? (
                      <View style={[styles.badgeContainer, { backgroundColor: tool.badgeColor }]}>
                        <Text style={[styles.badgeTextSmall, { color: tool.badgeTextColor || 'white' }]}>
                          {tool.badge}
                        </Text>
                      </View>
                    ) : (
                      <Ionicons name={tool.icon as any} size={24} color={tool.iconColor} />
                    )}
                  </View>
                  <Text style={styles.toolName}>{tool.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

          </View>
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
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'flex-start',
  },
  hostCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 4,
    paddingRight: 10,
    gap: 8,
    marginBottom: 8,
  },
  hostAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'white',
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
  currencyCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    gap: 4,
  },
  currencyText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  rightControls: {
    alignItems: 'flex-end',
  },
  participantRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 4,
  },
  participantAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'white',
  },
  moreCount: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'white',
  },
  moreCountText: {
    color: 'white',
    fontSize: 10,
  },
  windowControls: {
    gap: 8,
    alignItems: 'center',
  },
  closeBtn: {
    width: 32,
    height: 32,
    backgroundColor: '#EF4444',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  minimizeBtn: {
    width: 32,
    height: 32,
    backgroundColor: '#9333EA',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  minimizeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  bottomContent: {
    padding: 24,
    paddingBottom: 40,
    backgroundColor: 'rgba(31, 41, 55, 0.9)',
  },
  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  toolItem: {
    width: '25%', // 4 columns
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 50, // Slightly smaller than RoomTools for density
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  toolName: {
    color: 'white',
    fontSize: 10,
    textAlign: 'center',
  },
  badgeContainer: {
    width: 36,
    height: 36,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeTextSmall: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statusBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  statusBadgeText: {
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
});

export default VideoCallToolsPage;
