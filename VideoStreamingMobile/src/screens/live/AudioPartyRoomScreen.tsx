import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

import { liveService } from '../../services/live.service';

interface AudioPartyRoomScreenProps {
  navigation: any;
  route: any;
}

const AudioPartyRoomScreen: React.FC<AudioPartyRoomScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [showPKBattle, setShowPKBattle] = useState(false);
  const streamId = route.params?.streamId;
  const [stream, setStream] = useState<any>(null);

  React.useEffect(() => {
    if (streamId) {
      liveService.getStream(streamId).then(setStream).catch(console.error);
    }
  }, [streamId]);

  const [participants, setParticipants] = useState([
    { id: 1, name: 'Rajesh Kumar', isHost: true, userId: 1001 },
    { id: 2, name: 'Priya Singh', isHost: false, userId: 1002 },
    { id: 3, name: 'Amit Kumar', isAdmin: true, userId: 1003 }
  ]);

  React.useEffect(() => {
    if (stream?.participants) {
      // If backend returns participants, use them
      setParticipants(stream.participants);
    }
  }, [stream]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        style={StyleSheet.absoluteFill}
      />
      {/* Abstract overlay */}
      <View style={styles.abstractOverlay} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Womigo Join</Text>
          <Text style={styles.headerSubtitle}>2.5M Listeners</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.iconButton}>
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* PK Battle Button - Demo Trigger */}
      <TouchableOpacity
        style={styles.battleTrigger}
        onPress={() => setShowPKBattle(true)}
      >
        <Text style={styles.triggerText}>Show PK Battle</Text>
      </TouchableOpacity>

      {/* Participants Grid */}
      <View style={styles.gridContainer}>
        {participants.map((participant, index) => (
          <View key={participant.id} style={styles.participantItem}>
            <View style={[
              styles.avatarBorder,
              participant.isHost ? { borderColor: '#EAB308' } : // Yellow
                participant.isAdmin ? { borderColor: '#A855F7' } : // Purple
                  { borderColor: 'rgba(255,255,255,0.3)' }
            ]}>
              <Image source={require('../../../assets/image1.png')} style={styles.avatar} />
            </View>
            <Text style={styles.participantName}>{participant.name}</Text>

            {participant.isHost && (
              <View style={styles.roleBadgeHost}>
                <Text style={styles.badgeText}>Host</Text>
              </View>
            )}
            {participant.isAdmin && (
              <View style={styles.roleBadgeAdmin}>
                <Text style={[styles.badgeText, { color: 'white' }]}>Admin</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      {/* PK Battle Overlay */}
      {showPKBattle && (
        <View style={styles.pkOverlay}>
          <View style={styles.pkCard}>
            <Text style={styles.pkTitle}>PK Battle</Text>

            <View style={styles.pkContent}>
              <View style={styles.pkHost}>
                <View style={[styles.pkAvatarBorder, { borderColor: '#EF4444' }]}>
                  <Image source={require('../../../assets/image1.png')} style={styles.pkAvatar} />
                </View>
                <Text style={styles.pkName}>Host 1</Text>
                <Text style={styles.pkId}>ID: 1001</Text>
              </View>

              <Text style={styles.vsText}>VS</Text>

              <View style={styles.pkHost}>
                <View style={[styles.pkAvatarBorder, { borderColor: '#3B82F6' }]}>
                  <Image source={require('../../../assets/image2.png')} style={styles.pkAvatar} />
                </View>
                <Text style={styles.pkName}>Host 2</Text>
                <Text style={styles.pkId}>ID: 1002</Text>
              </View>
            </View>

            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>2:45</Text>
              <Text style={styles.timerSubText}>Time Remaining</Text>
            </View>

            <TouchableOpacity
              style={styles.joinBattleBtn}
              onPress={() => setShowPKBattle(false)}
            >
              <Text style={styles.joinBattleText}>Join Battle</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Bottom Bar */}
      <View style={[styles.bottomBar, { paddingBottom: 100 }]}>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Type a message..."
            placeholderTextColor="rgba(255,255,255,0.7)"
            style={styles.input}
          />
        </View>
        <TouchableOpacity style={[styles.circleButton, { backgroundColor: '#F97316' }]}>
          <Text style={{ fontSize: 20 }}>🎁</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleButton}>
          <Text style={{ fontSize: 20 }}>😊</Text>
        </TouchableOpacity>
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
  abstractOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(50, 0, 100, 0.2)', // Simulated overlay
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
  },
  battleTrigger: {
    alignSelf: 'center',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 8,
    zIndex: 10,
  },
  triggerText: {
    color: 'white',
    fontSize: 10,
  },
  gridContainer: {
    marginTop: 40,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
    zIndex: 10,
  },
  participantItem: {
    alignItems: 'center',
    width: '30%',
    marginBottom: 20,
  },
  avatarBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    padding: 3,
    marginBottom: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  participantName: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  roleBadgeHost: {
    backgroundColor: '#EAB308',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  roleBadgeAdmin: {
    backgroundColor: '#A855F7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'black',
  },
  pkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
    paddingHorizontal: 20,
  },
  pkCard: {
    width: '100%',
    backgroundColor: '#7C3AED', // violet-600 base
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  pkTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  pkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  pkHost: {
    alignItems: 'center',
  },
  pkAvatarBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  pkAvatar: {
    width: '100%',
    height: '100%',
  },
  pkName: {
    color: 'white',
    fontWeight: '600',
    marginBottom: 2,
  },
  pkId: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
  vsText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  timerText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  timerSubText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
  },
  joinBattleBtn: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  joinBattleText: {
    color: '#7C3AED',
    fontWeight: 'bold',
    fontSize: 16,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 24,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  input: {
    color: 'white',
    fontSize: 14,
  },
  circleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

});

export default AudioPartyRoomScreen;
