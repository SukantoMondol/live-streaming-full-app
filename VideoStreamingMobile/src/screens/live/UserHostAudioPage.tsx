import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import liveService from '../../services/live.service';

const { width } = Dimensions.get('window');

interface UserHostAudioPageProps {
  navigation: any;
  route: any;
}

const UserHostAudioPage: React.FC<UserHostAudioPageProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const stream = route.params?.stream;

  useEffect(() => {
    if (stream?.id) {
      liveService.joinStream(stream.id).catch(e => console.error(e));
      return () => {
        liveService.leaveStream(stream.id).catch(e => console.error(e));
      };
    }
  }, [stream]);

  const chatMessages = [
    { user: 'Roshni', level: 43, message: 'okay... Take Care...', translated: false, id: 1 },
    { user: 'Niklas', level: 21, message: 'да я уже в угол встал, на горох', translated: true, original: 'да я уже в угол встал, на горох', translation: "I'm already in the corner, on the peas.", id: 2 },
    { user: 'Twinkle', level: 7, message: 'enter the stream 😉', translated: false, id: 3 },
    { user: 'Danny', level: 0, message: 'Hello..', translated: false, id: 4 }
  ];

  return (
    <View style={styles.container}>
      {/* Background */}
      <Image
        source={require('../../../assets/background.png')} // Assuming background.png is available, or use generic
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.darkOverlay} />

      {/* Header Info */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.hostInfo}>
          <Image source={require('../../../assets/image1.png')} style={styles.hostAvatar} />
          <View style={styles.hostTexts}>
            <Text style={styles.hostName}>{stream?.host?.nickname || 'Wamiqa J..'}</Text>
            <Text style={styles.hostId}>ID: {stream?.host?.id.slice(0, 8) || '7205215'}</Text>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Ionicons name="add" size={16} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.shieldBadge}>
          <Text style={{ fontSize: 20 }}>🛡️</Text>
        </View>

        <View style={styles.viewersContainer}>
          <View style={styles.viewerAvatars}>
            <Image source={require('../../../assets/image2.png')} style={styles.smallAvatar} />
            <Image source={require('../../../assets/image1.png')} style={[styles.smallAvatar, { marginLeft: -10 }]} />
          </View>
          <Text style={styles.viewerCount}>+{stream?.viewers || 98}</Text>
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.navigate('Home')}>
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Earnings Badge */}
      <View style={styles.earningsContainer}>
        <LinearGradient
          colors={['#FACC15', '#CA8A04']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.earningsBadge}
        >
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.earningsText}>100.10 k</Text>
        </LinearGradient>
      </View>

      {/* W Logo */}
      <View style={[styles.wLogo, { top: insets.top + 50 }]}>
        <Text style={styles.wLogoText}>W</Text>
      </View>

      {/* Main Host Seats */}
      <View style={styles.hostSeatsContainer}>
        <View style={styles.hostSeat}>
          <View style={[styles.hostAvatarBorder, { borderColor: '#4ADE80' }]}>
            <Image source={require('../../../assets/image1.png')} style={styles.seatAvatar} />
          </View>
          <Text style={styles.seatName}>Wamiqa Jain</Text>
        </View>

        <View style={styles.noteSeparator}>
          <View style={styles.noteIcon}>
            <Ionicons name="musical-notes" size={20} color="white" />
          </View>
        </View>

        <View style={styles.hostSeat}>
          <View style={[styles.hostAvatarBorder, { borderColor: 'white', padding: 0 }]}>
            <Image source={require('../../../assets/image2.png')} style={styles.seatAvatar} />
          </View>
          <Text style={styles.seatName}>Wamiqa Jain</Text>
        </View>
      </View>

      {/* Participants Grid */}
      <View style={styles.gridContainer}>
        <View style={styles.gridRow}>
          <View style={styles.gridItem}>
            <View style={[styles.gridAvatarWrapper, { borderColor: '#4ADE80' }]}>
              <Image source={require('../../../assets/image1.png')} style={styles.gridAvatar} />
              <View style={styles.micIcon}>
                <Ionicons name="mic" size={10} color="white" />
              </View>
            </View>
            <Text style={styles.gridName}>Meet Bros</Text>
            <View style={styles.gridCoin}>
              <Text style={styles.smallCoin}>🪙</Text>
              <Text style={styles.smallCoinText}>0</Text>
            </View>
          </View>

          <View style={styles.gridItem}>
            <View style={[styles.gridAvatarWrapper, { borderColor: '#FACC15' }]}>
              <Image source={require('../../../assets/image2.png')} style={styles.gridAvatar} />
              <View style={styles.micIcon}>
                <Ionicons name="mic" size={10} color="white" />
              </View>
            </View>
            <Text style={styles.gridName}>Anushka</Text>
            <View style={styles.gridCoin}>
              <Text style={styles.smallCoin}>🪙</Text>
              <Text style={styles.smallCoinText}>0</Text>
            </View>
          </View>

          <View style={styles.gridItem}>
            <View style={styles.emptySeat}>
              <Ionicons name="mic-outline" size={24} color="white" />
            </View>
            <Text style={styles.gridName}>Seat No:-3</Text>
          </View>

          <View style={styles.gridItem}>
            <View style={[styles.emptySeat, { borderColor: '#3B82F6' }]}>
              <Ionicons name="mic-outline" size={24} color="white" />
            </View>
            <Text style={styles.gridName}>Seat No:-4</Text>
          </View>
        </View>

        <View style={[styles.gridRow, { marginTop: 16 }]}>
          {[5, 6, 7, 8].map((num) => (
            <View key={num} style={styles.gridItem}>
              <View style={[styles.emptySeat, { backgroundColor: '#374151' }]}>
                <Ionicons name="lock-closed" size={20} color="white" opacity={0.7} />
              </View>
              <Text style={styles.gridName}>Seat No:-{num}</Text>
            </View>
          ))}
        </View>

        {/* Join Button */}
        <View style={styles.joinButtonContainer}>
          <View style={styles.joinButton}>
            <Text style={styles.joinName}>Alexander</Text>
            <View style={styles.verticalDivider} />
            <Text style={styles.joinAction}>join</Text>
          </View>
        </View>
      </View>

      {/* Chat Messages */}
      <ScrollView style={styles.chatContainer} showsVerticalScrollIndicator={false}>
        {chatMessages.map((msg) => (
          <View key={msg.id} style={[
            styles.chatBubble,
            msg.translated ? { backgroundColor: 'rgba(34, 197, 94, 0.6)' } : { backgroundColor: 'rgba(75, 85, 99, 0.6)' }
          ]}>
            <View style={[styles.levelBadge, { backgroundColor: msg.level > 20 ? '#A855F7' : '#3B82F6' }]}>
              <Text style={styles.levelText}>LV {msg.level}</Text>
            </View>
            <View style={styles.messageContent}>
              {msg.translated ? (
                <>
                  <Text style={styles.userName}>{msg.user} : {msg.original}</Text>
                  <Text style={styles.translation}>{msg.translation}</Text>
                </>
              ) : (
                <Text style={styles.userName}>{msg.user} : {msg.message}</Text>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, { paddingBottom: 100 }]}>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Say Hi..."
            placeholderTextColor="rgba(255,255,255,0.6)"
            style={styles.input}
          />
          <TouchableOpacity style={styles.emojiBtn}>
            <Text>😊</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.circleBtn, { backgroundColor: '#EC4899' }]}>
            <Text style={{ fontSize: 20 }}>🎁</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.circleBtn, { backgroundColor: '#3B82F6' }]}>
            <Ionicons name="game-controller" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.circleBtn, { backgroundColor: '#22C55E' }]}>
            <Ionicons name="grid" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Game Icon */}
      <View style={[styles.gameIconContainer, { bottom: 170 }]}>
        <LinearGradient
          colors={['#FACC15', '#EF4444', '#9333EA']}
          style={styles.gameIcon}
        >
          <Text style={{ fontSize: 24 }}>🎰</Text>
        </LinearGradient>
        <Text style={styles.gameText}>Play Game</Text>
      </View>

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
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 4,
    paddingRight: 12,
  },
  hostAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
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
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
  followButton: {
    backgroundColor: '#EC4899',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shieldBadge: {
    width: 36,
    height: 40,
    backgroundColor: '#DC2626',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewerAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'white',
  },
  viewerCount: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  earningsContainer: {
    alignItems: 'center',
    marginTop: 12,
    zIndex: 10,
  },
  earningsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  coinIcon: {
    fontSize: 16,
  },
  earningsText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  wLogo: {
    position: 'absolute',
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#9333EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wLogoText: {
    color: 'white',
    fontWeight: 'bold',
  },
  hostSeatsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    gap: 30,
    zIndex: 10,
  },
  hostSeat: {
    alignItems: 'center',
  },
  hostAvatarBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  seatAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  seatName: {
    color: 'white',
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
  },
  noteSeparator: {
    marginBottom: 20,
  },
  noteIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    zIndex: 10,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gridItem: {
    alignItems: 'center',
    width: (width - 40) / 4,
  },
  gridAvatarWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    padding: 2,
  },
  gridAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
  },
  micIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#3B82F6',
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridName: {
    color: 'white',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
  gridCoin: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  smallCoin: {
    fontSize: 10,
  },
  smallCoinText: {
    color: 'white',
    fontSize: 10,
  },
  emptySeat: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(55, 65, 81, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  joinButtonContainer: {
    alignItems: 'flex-end',
    marginTop: 12,
  },
  joinButton: {
    flexDirection: 'row',
    backgroundColor: 'rgba(139, 92, 246, 0.6)', // purple
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    gap: 8,
  },
  joinName: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  verticalDivider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  joinAction: {
    color: 'white',
    fontSize: 12,
  },
  chatContainer: {
    position: 'absolute',
    bottom: 180,
    left: 16,
    right: 16,
    height: 150,
    zIndex: 20,
  },
  chatBubble: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
    padding: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
    maxWidth: '90%',
  },
  levelBadge: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  levelText: {
    fontSize: 10,
    color: 'white',
    fontWeight: 'bold',
  },
  messageContent: {
    flex: 1,
  },
  userName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  translation: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    marginTop: 2,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    zIndex: 30,
  },
  inputContainer: {
    flex: 1,
    height: 48,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: 'white',
  },
  emojiBtn: {
    padding: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  circleBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameIconContainer: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
    zIndex: 10,
  },
  gameIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  gameText: {
    color: 'white',
    fontSize: 10,
    marginTop: 4,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowRadius: 2,
  },

});

export default UserHostAudioPage;
