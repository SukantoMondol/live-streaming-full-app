const screens = [
    // Auth
    'auth/ChooseAccountScreen',
    'auth/MoreLoginScreen',
    'auth/SignUpScreen',
    'auth/VerifyScreen',
    'auth/SignUpWithPhoneScreen',
    'auth/CompleteProfileScreen',
    'auth/SignInScreen',
    'auth/AuthenticationPage',
    'auth/PhoneBindingPage',

    // Main
    'main/SearchScreen',
    'main/CountryScreen',
    'main/ChatScreen',
    'main/VideoFeedPage',
    'main/LeaderboardPage',
    'main/SettingsPage',
    'main/CustomerServicePage',
    'main/AboutWorldPage',
    'main/InviteFriendsPage',
    'main/InvitePage',
    'main/GrabOrdersScreen',
    'main/CallManagementScreen',
    'main/RoomToolsPage',

    // Live
    'live/UserLiveScreen',
    'live/LiveSetupPage',
    'live/LiveStreamingPage',
    'live/PartyRoomScreen',
    'live/AudioPartyRoomScreen',
    'live/AudioPartyRoomPage',
    'live/UserHostAudioPage',
    'live/MultiScreen',
    'live/PKScreen',
    'live/VideoCallToolsPage',
    'live/LiveDataPage',

    // Profile
    'profile/ProfileEditPage',
    'profile/EditProfileFormPage',
    'profile/HostProfilePage',
    'profile/RichLevelPage',
    'profile/HostLevelPage',
    'profile/PhotoUploadPage',

    // Commerce
    'commerce/RechargeScreen',
    'commerce/WalletPage',
    'commerce/ShopPage',
    'commerce/VIPPage',
    'commerce/RewardsPage',
    'commerce/GiftPage',
    'commerce/CoinGrabPage',
    'commerce/DiamondTradingPage',
    'commerce/CoinSellerScreen',
    'commerce/OfflineTopUpScreen',
    'commerce/DiamondRecordsScreen',
    'commerce/MyOrdersScreen',

    // Agency
    'agency/AgencyScreen',
    'agency/CreateAgencyPage',
    'agency/JoinAgencyScreen',
    'agency/AgentInfoScreen',
    'agency/AgencyManagementScreen',
    'agency/AgencyCenterScreen',
    'agency/AgencyCoinProfilePage',
    'agency/InviteHostScreen',
    'agency/AgentTopUpScreen',
    'agency/AddHostPage'
];

const fs = require('fs');
const path = require('path');

const template = (name) => `import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ${name.split('/').pop()} = ({ navigation }: any) => {
  return (
    <LinearGradient
      colors={['#F5E8FF', '#E8F8F0']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>${name.split('/').pop()}</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.text}>Converting ${name.split('/').pop()}...</Text>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  text: {
    fontSize: 16,
    color: '#666',
  },
});

export default ${name.split('/').pop()};
`;

screens.forEach(screen => {
    const filePath = path.join(__dirname, 'src/screens', `${screen}.tsx`);
    const dir = path.dirname(filePath);

    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, template(screen));
        console.log(`Created ${screen}`);
    }
});
