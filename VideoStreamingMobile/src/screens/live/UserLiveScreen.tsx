import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView, Dimensions, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import liveService from '../../services/live.service';

const { width, height } = Dimensions.get('window');

interface UserLiveScreenProps {
  navigation: any;
  route: any;
}

const UserLiveScreen: React.FC<UserLiveScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const stream = route.params?.stream; // Passed from Home or List
  const [viewers, setViewers] = useState(stream?.viewers || 0);

  useEffect(() => {
    let active = true;
    const join = async () => {
      if (stream?.id) {
        try {
          await liveService.joinStream(stream.id);
          // In a real app, socket would update this. Mocking increment.
          if (active) setViewers((v: number) => v + 1);
        } catch (e) {
          console.error("Failed to join stream", e);
        }
      }
    };
    join();

    return () => {
      active = false;
      if (stream?.id) {
        liveService.leaveStream(stream.id).catch(err => console.error("Leave error", err));
      }
    };
  }, [stream?.id]);

  const chatMessages = [
    { user: 'Roshni', level: 43, message: 'okay... Take Care...', translated: false, id: 1 },
    { user: 'Niklas', level: 21, message: 'да я уже в угол встал, на горох', translated: true, original: 'да я уже в угол встал, на горох', translation: "I'm already in the corner, on the peas.", id: 2 },
    { user: 'Twinkle', level: 4, message: 'enter the stream 😉', translated: false, id: 3 },
    { user: 'Danny', level: 1, message: 'Hello..', translated: false, id: 4 }
  ];

  const gifts = ['🌹', '💎', '👑', '🚗', '⚡', '🎉', '🔥', '💰'];

  return (
    <View style={styles.container}>
      {/* Background Image (Simulating Video) */}
      <Image
        source={require('../../../assets/user.jpg')} // Placeholder for video stream
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Header Overlay */}
      <View style={[styles.headerOverlay, { paddingTop: insets.top + 10 }]}>
        <View style={styles.topRow}>
          {/* Streamer Info */}
          <View style={styles.streamerContainer}>
            <View style={styles.avatarBorder}>
              <Image source={require('../../../assets/image1.png')} style={styles.avatar} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.streamerName}>{stream?.host?.nickname || 'Streamer'}</Text>
              <Text style={styles.streamerId}>ID: {stream?.hostId?.slice(0, 8) || 'Unknown'}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Ionicons name="add" size={16} color="white" />
            </TouchableOpacity>
            <View style={styles.rankBadge}>
              <Text style={{ fontSize: 12 }}>👑</Text>
            </View>
          </View>

          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.navigate('Home')}>
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Earnings & Viewers */}
        <View style={styles.secondRow}>
          <View style={styles.earningsBadge}>
            <Text style={{ fontSize: 12 }}>🪙</Text>
            <Text style={styles.earningsText}>100.10 k</Text>
          </View>
        </View>

        <View style={styles.viewersRow}>
          <View style={styles.viewerAvatars}>
            <Image source={require('../../../assets/image2.png')} style={styles.smallAvatar} />
            <Image source={require('../../../assets/image1.png')} style={[styles.smallAvatar, { marginLeft: -10 }]} />
            <Image source={require('../../../assets/image2.png')} style={[styles.smallAvatar, { marginLeft: -10 }]} />
            <View style={styles.viewerCountBadge}>
              <Text style={styles.viewerCountText}>+98</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Overlays Container (floating elements) */}
      <View style={styles.overlaysContainer}>
        {/* Welcome Message */}
        <View style={styles.welcomeMessage}>
          <Text style={styles.welcomeText}>
            Welcome to the party room. We monitor every LIVE Party to keep the community safe and healthy. Behaviors of bullies, harasses, or intimidates will be reported or banned from use.
          </Text>
        </View>

        {/* Gift Notification */}
        <View style={[styles.notificationPill, { marginTop: 'auto', marginBottom: 8 }]}>
          <Image source={require('../../../assets/image1.png')} style={styles.pillAvatar} />
          <View style={{ marginRight: 8 }}>
            <Text style={styles.pillName}>David Son</Text>
            <Text style={styles.pillSub}>Crystal Diamond</Text>
          </View>
          <Text style={{ fontSize: 16 }}>💎</Text>
          <Text style={styles.pillCount}>x1</Text>
        </View>
      </View>

      {/* Right Side Floating Elements */}
      <View style={styles.rightOverlays}>
        <View style={styles.entryMessage}>
          <Image source={require('../../../assets/image2.png')} style={styles.entryAvatar} />
          <Text style={styles.entryText}>Alex : entered the room</Text>
        </View>

        <View style={styles.joinRequest}>
          <Text style={styles.joinText}>Alexander</Text>
          <View style={styles.divider} />
          <Text style={styles.joinAction}>join</Text>
        </View>
      </View>

      {/* Chat Area */}
      <ScrollView style={styles.chatArea} showsVerticalScrollIndicator={false}>
        {chatMessages.map((msg) => (
          <View key={msg.id} style={[
            styles.chatBubble,
            msg.translated && styles.chatBubbleTranslated
          ]}>
            <View style={[styles.levelBadge, { backgroundColor: msg.level > 20 ? '#A855F7' : '#3B82F6' }]}>
              <Text style={styles.levelText}>LV {msg.level}</Text>
            </View>
            <View style={{ flex: 1 }}>
              {msg.translated ? (
                <>
                  <Text style={styles.chatName}>{msg.user} : {msg.original}</Text>
                  <Text style={styles.chatTranslation}>{msg.translation}</Text>
                </>
              ) : (
                <Text style={styles.chatName}>{msg.user} : {msg.message}</Text>
              )}
            </View>
            {msg.user === 'Roshni' && (
              <View style={styles.modBadge}>
                <Text style={styles.modText}>T</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Bottom Action Bar */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        style={[styles.bottomBar, { paddingBottom: insets.bottom + 60 }]} // Extra padding for safe area + FooterBar height if needed to be above it, but design usually puts floating bar above tabs or hides tabs. Assuming FooterBar is at bottom bottom.
      >
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Say Hi..."
            placeholderTextColor="rgba(255,255,255,0.7)"
            style={styles.input}
          />
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Text style={{ fontSize: 20 }}>😊</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.giftBtn}
          onPress={() => setShowGiftPanel(true)}
        >
          <LinearGradient
            colors={['#F472B6', '#60A5FA']}
            style={styles.iconGradient}
          >
            <Text style={{ fontSize: 20 }}>🎁</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="share-social" size={20} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="ellipsis-horizontal" size={20} color="white" />
        </TouchableOpacity>
      </KeyboardAvoidingView>

      {/* Gift Panel Modal */}
      {showGiftPanel && (
        <TouchableOpacity
          style={styles.giftModalOverlay}
          activeOpacity={1}
          onPress={() => setShowGiftPanel(false)}
        >
          <View style={styles.giftPanel} onStartShouldSetResponder={() => true}>
            <View style={styles.giftHeader}>
              <Text style={styles.giftTitle}>Send a Gift</Text>
              <TouchableOpacity onPress={() => setShowGiftPanel(false)}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <View style={styles.giftGrid}>
              {gifts.map((gift, index) => (
                <TouchableOpacity key={index} style={styles.giftItem}>
                  <Text style={{ fontSize: 32, marginBottom: 4 }}>{gift}</Text>
                  <Text style={styles.giftCost}>{index * 10}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.giftActions}>
              <TouchableOpacity style={styles.actionBtnPrimary}>
                <LinearGradient
                  colors={['#9333EA', '#DB2777']}
                  style={styles.actionGradient}
                >
                  <Text style={styles.actionText}>Send</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnSecondary}>
                <LinearGradient
                  colors={['#EAB308', '#F97316']}
                  style={styles.actionGradient}
                >
                  <Text style={styles.actionText}>Recharge</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      )}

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
  backgroundImage: {
    position: 'absolute',
    width: width,
    height: height,
  },
  headerOverlay: {
    paddingHorizontal: 16,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  streamerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 24,
    padding: 4,
    paddingRight: 12,
  },
  avatarBorder: {
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 20,
    padding: 1,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  infoText: {
    marginLeft: 8,
    marginRight: 8,
  },
  streamerName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  streamerId: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  followButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  rankBadge: {
    width: 24,
    height: 28,
    backgroundColor: '#DC2626',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondRow: {
    marginTop: 8,
    alignItems: 'flex-start',
  },
  earningsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  earningsText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  viewersRow: {
    marginTop: 8,
  },
  viewerAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'white',
  },
  viewerCountBadge: {
    marginLeft: 8,
  },
  viewerCountText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  overlaysContainer: {
    position: 'absolute',
    top: 150,
    left: 16,
    width: width * 0.6,
    bottom: 250, // Leave space for chat
  },
  welcomeMessage: {
    backgroundColor: 'rgba(31, 41, 55, 0.8)',
    padding: 12,
    borderRadius: 12,
  },
  welcomeText: {
    color: 'white',
    fontSize: 12,
    lineHeight: 16,
  },
  notificationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.8)',
    padding: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  pillAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'white',
  },
  pillName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pillSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  pillCount: {
    color: 'white',
    marginLeft: 4,
    fontWeight: 'bold',
  },
  rightOverlays: {
    position: 'absolute',
    bottom: 300,
    right: 16,
    alignItems: 'flex-end',
    gap: 8,
  },
  entryMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 146, 60, 0.9)', // orange
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 8,
  },
  entryAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  entryText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  joinRequest: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.8)', // purple
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 8,
  },
  joinText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  joinAction: {
    color: 'white',
    fontSize: 10,
  },
  chatArea: {
    position: 'absolute',
    bottom: 150,
    left: 16,
    right: 16,
    height: 200,
    zIndex: 5,
  },
  chatBubble: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
    maxWidth: '85%',
  },
  chatBubbleTranslated: {
    backgroundColor: 'rgba(34, 197, 94, 0.6)',
  },
  levelBadge: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  levelText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  chatName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatTranslation: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginTop: 2,
  },
  modBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 4,
    borderRadius: 4,
    marginLeft: 4,
  },
  modText: {
    color: 'white',
    fontSize: 10,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 20,
    gap: 8,
  },
  inputContainer: {
    flex: 1,
    height: 44,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 22,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  input: {
    color: 'white',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  giftBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  giftModalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
    zIndex: 50,
  },
  giftPanel: {
    backgroundColor: '#1F2937',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    height: 400,
  },
  giftHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  giftTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  giftGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  giftItem: {
    width: (width - 48 - 30) / 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  giftCost: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
  giftActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 'auto',
  },
  actionBtnPrimary: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionBtnSecondary: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default UserLiveScreen;
