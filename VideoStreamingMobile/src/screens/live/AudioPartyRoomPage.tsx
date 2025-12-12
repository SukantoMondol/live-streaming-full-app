import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, ScrollView, TextInput, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import liveService from '../../services/live.service';

const { width, height } = Dimensions.get('window');

interface AudioPartyRoomPageProps {
  navigation: any;
  route: any;
}

const AudioPartyRoomPage: React.FC<AudioPartyRoomPageProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [selectedGift, setSelectedGift] = useState('Sapphire Crown');
  const [selectedCategory, setSelectedCategory] = useState('Popular');
  const [quantity, setQuantity] = useState(1);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const stream = route.params?.stream;

  useEffect(() => {
    if (stream?.id) {
      liveService.joinStream(stream.id).catch(e => console.error(e));
      return () => {
        liveService.leaveStream(stream.id).catch(e => console.error(e));
      };
    }
  }, [stream]);

  const giftCategories = ['Popular', 'Interest', 'Festival', 'Celebrity', 'Roma'];

  const gifts = [
    { name: 'Sapphire Crown', cost: 100, image: '👑' },
    { name: 'Gold Wing Crest', cost: 200, image: '🦅' },
    { name: 'Golden Arrow', cost: 400, image: '🏹' },
    { name: 'Swan Lake Couple', cost: 500, image: '🦢' },
    { name: 'Diamond Ring', cost: 50, image: '💍' },
    { name: 'Trumpet', cost: 600, image: '🎺' },
    { name: 'Jewel Crown', cost: 1000, image: '💎' },
    { name: 'Love Gift Box', cost: 500, image: '💝' },
    { name: 'Castle', cost: 700, image: '🏰' },
    { name: 'Hand-held rice', cost: 600, image: '🌾' },
    { name: 'Lollipop', cost: 300, image: '🍭' },
    { name: 'Donut', cost: 200, image: '🍩' }
  ];

  return (
    <View style={styles.container}>
      {/* Background */}
      <LinearGradient
        colors={['#1A2B4D', '#0A1B3D']}
        style={StyleSheet.absoluteFill}
      >
        {/* Geometric Patterns (Simulated with views/opacity) */}
        <View style={[styles.patternCircle, { top: 100, left: -50 }]} />
        <View style={[styles.patternCircle, { top: 300, right: -50 }]} />
      </LinearGradient>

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

        <View style={styles.viewersContainer}>
          <View style={styles.viewerAvatars}>
            <Image source={require('../../../assets/image2.png')} style={styles.smallAvatar} />
            <Image source={require('../../../assets/image1.png')} style={[styles.smallAvatar, { marginLeft: -10 }]} />
            <Image source={require('../../../assets/image2.png')} style={[styles.smallAvatar, { marginLeft: -10 }]} />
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
          <Text style={styles.earningsText}>$ 100.10 k</Text>
        </LinearGradient>
      </View>

      {/* Main Host Seats */}
      <View style={styles.hostSeatsContainer}>
        <View style={styles.hostSeat}>
          <View style={styles.hostAvatarWrapper}>
            <Image source={require('../../../assets/image1.png')} style={styles.seatAvatar} />
          </View>
          <Text style={styles.seatName}>ضياء</Text>
          <Text style={styles.seatSubName}>سميرة</Text>
        </View>

        <View style={styles.connector}>
          <View style={styles.connectorIcon}>
            <Ionicons name="pulse" size={20} color="white" />
          </View>
        </View>

        <View style={styles.hostSeat}>
          <View style={[styles.hostAvatarWrapper, { borderColor: '#42A5FF' }]}>
            <Image source={require('../../../assets/image2.png')} style={styles.seatAvatar} />
          </View>
          <Text style={styles.seatName}>عائشة</Text>
          <Text style={styles.seatSubName}>أمينة</Text>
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
            <Text style={styles.gridName}>ضحى</Text>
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
            <Text style={styles.gridName}>Meet Bros</Text>
            <View style={styles.gridCoin}>
              <Text style={styles.smallCoin}>🪙</Text>
              <Text style={styles.smallCoinText}>0</Text>
            </View>
          </View>

          <View style={styles.gridItem}>
            <View style={styles.emptySeat}>
              <Ionicons name="mic-outline" size={24} color="white" />
            </View>
            <Text style={styles.gridName}>6</Text>
          </View>

          <View style={styles.gridItem}>
            <View style={styles.emptySeat}>
              <Ionicons name="mic-outline" size={24} color="white" />
            </View>
            <Text style={styles.gridName}>7</Text>
          </View>
        </View>

        <View style={[styles.gridRow, { marginTop: 16 }]}>
          {[8, 9, 10, 11].map((num) => (
            <View key={num} style={styles.gridItem}>
              <View style={styles.emptySeat}>
                <Ionicons name={num > 9 ? "mic-outline" : "mic-outline"} size={24} color="white" />
              </View>
              <Text style={styles.gridName}>{num}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, { paddingBottom: 100 }]}>
        <TouchableOpacity
          style={styles.giftButton}
          onPress={() => setShowGiftPanel(!showGiftPanel)}
        >
          <Text style={{ fontSize: 24 }}>🎁</Text>
        </TouchableOpacity>

        {/* Other actions could go here */}
      </View>

      {/* Gift Panel Overlay */}
      {showGiftPanel && (
        <View style={styles.giftPanel}>
          <BlurView intensity={80} tint="dark" style={styles.giftPanelBlur}>
            {/* Header */}
            <View style={styles.giftHeader}>
              <View style={styles.giftToContainer}>
                <Text style={styles.giftToText}>Send to : Reya</Text>
                <View style={styles.recipientsAvatars}>
                  <Image source={require('../../../assets/image1.png')} style={styles.recipientAvatar} />
                  <Image source={require('../../../assets/image2.png')} style={styles.recipientAvatar} />
                </View>
              </View>
              <TouchableOpacity style={styles.allButton}>
                <LinearGradient
                  colors={['#A855F7', '#EC4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.allButtonGradient}
                >
                  <Text style={styles.allButtonText}>All</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Categories */}
            <View style={styles.categoriesContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {giftCategories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[
                      styles.categoryTab,
                      selectedCategory === cat && styles.categoryActive
                    ]}
                  >
                    <Text style={[
                      styles.categoryText,
                      selectedCategory === cat ? styles.categoryTextActive : styles.categoryTextInactive
                    ]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Gift Grid */}
            <View style={styles.giftGrid}>
              {gifts.map((gift, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedGift(gift.name)}
                  style={[
                    styles.giftItem,
                    selectedGift === gift.name && styles.giftItemActive
                  ]}
                >
                  <Text style={{ fontSize: 32, marginBottom: 4 }}>{gift.image}</Text>
                  <Text style={styles.giftName} numberOfLines={1}>{gift.name}</Text>
                  <View style={styles.giftCost}>
                    <Text style={styles.costIcon}>💎</Text>
                    <Text style={styles.costText}>{gift.cost}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Footer Stats & Send */}
            <View style={styles.giftFooter}>
              <View style={styles.balanceContainer}>
                <Text style={{ color: '#EC4899', marginRight: 4 }}>💎</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>100.1 k</Text>
              </View>

              <View style={styles.sendActions}>
                <TouchableOpacity style={styles.quantityButton}>
                  <Text style={styles.quantityText}>x{quantity}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.sendButton}>
                  <LinearGradient
                    colors={['#A855F7', '#EC4899']}
                    style={styles.sendButtonGradient}
                  >
                    <Text style={styles.sendButtonText}>Send</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </BlurView>
        </View>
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
  patternCircle: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.03)',
    transform: [{ scale: 1.5 }],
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
    backgroundColor: '#EC4899', // Pink
    width: 18,
    height: 18,
    borderRadius: 9,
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
  hostSeatsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    gap: 20,
    zIndex: 10,
  },
  hostSeat: {
    alignItems: 'center',
  },
  hostAvatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#FF42A5',
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    // Gradient border logic is tricky in RN without library, simplified to solid color + padding
  },
  seatAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
  },
  seatName: {
    color: 'white',
    marginTop: 8,
    fontWeight: '600',
    fontSize: 14,
  },
  seatSubName: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  connector: {
    marginTop: -20,
  },
  connectorIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1A2B4D',
  },
  gridContainer: {
    marginTop: 30,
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
    position: 'relative',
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
    borderWidth: 1,
    borderColor: 'white',
  },
  gridName: {
    color: 'white',
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  gridCoin: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 2,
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
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  giftButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EC4899',
    justifyContent: 'center',
    alignItems: 'center',
  },
  giftPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    zIndex: 50,
  },
  giftPanelBlur: {
    flex: 1,
    padding: 16,
  },
  giftHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  giftToContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  giftToText: {
    color: 'white',
    fontWeight: '600',
  },
  recipientsAvatars: {
    flexDirection: 'row',
  },
  recipientAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'white',
    marginLeft: -8,
  },
  allButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  allButtonGradient: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  allButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoryTab: {
    marginRight: 20,
    paddingBottom: 4,
  },
  categoryActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#EC4899',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: 'white',
  },
  categoryTextInactive: {
    color: 'rgba(255,255,255,0.6)',
  },
  giftGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  giftItem: {
    width: (width - 48 - 24) / 4, // 4 cols, padding
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  giftItemActive: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: '#EC4899',
  },
  giftName: {
    color: 'white',
    fontSize: 10,
    marginBottom: 4,
  },
  giftCost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  costIcon: {
    fontSize: 10,
  },
  costText: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: 'bold',
  },
  giftFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sendActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quantityButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  quantityText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sendButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendButtonGradient: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default AudioPartyRoomPage;
