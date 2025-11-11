import { useState } from 'react'
import SplashScreen from './pages/SplashScreen'
import ChooseAccountScreen from './pages/ChooseAccountScreen'
import MoreLoginScreen from './pages/MoreLoginScreen'
import SignUpScreen from './pages/SignUpScreen'
import VerifyScreen from './pages/VerifyScreen'
import SignUpWithPhoneScreen from './pages/SignUpWithPhoneScreen'
import CompleteProfileScreen from './pages/CompleteProfileScreen'
import SignInScreen from './pages/SignInScreen'
import HomeScreen from './pages/HomeScreen'
import SearchScreen from './pages/SearchScreen'
import CountryScreen from './pages/CountryScreen'
import PartyRoomScreen from './pages/PartyRoomScreen'
import MultiScreen from './pages/MultiScreen'
import PKScreen from './pages/PKScreen'
import UserLiveScreen from './pages/UserLiveScreen'
import AudioPartyRoomScreen from './pages/AudioPartyRoomScreen'
import GiftPage from './pages/GiftPage'
import HostProfilePage from './pages/HostProfilePage'
import AgencyCoinProfilePage from './pages/AgencyCoinProfilePage'
import UserHostAudioPage from './pages/UserHostAudioPage'
import AudioPartyRoomPage from './pages/AudioPartyRoomPage'
import RoomToolsPage from './pages/RoomToolsPage'
import ParrotScreen from './pages/ParrotScreen'
import LiveSetupPage from './pages/LiveSetupPage'
import LiveStreamingPage from './pages/LiveStreamingPage'
import VideoCallToolsPage from './pages/VideoCallToolsPage'
import MomentsFeedPage from './pages/MomentsFeedPage'
import VideoFeedPage from './pages/VideoFeedPage'
import MessagesPage from './pages/MessagesPage'
import ChatScreen from './pages/ChatScreen'
import ProfileScreen from './pages/ProfileScreen'
import ProfileEditPage from './pages/ProfileEditPage'
import EditProfileFormPage from './pages/EditProfileFormPage'
import RichLevelPage from './pages/RichLevelPage'
import HostLevelPage from './pages/HostLevelPage'
import LeaderboardPage from './pages/LeaderboardPage'
import AuthenticationPage from './pages/AuthenticationPage'
import PhotoUploadPage from './pages/PhotoUploadPage'
import PhoneBindingPage from './pages/PhoneBindingPage'
import SettingsPage from './pages/SettingsPage'
import AboutWorldPage from './pages/AboutWorldPage'
import CustomerServicePage from './pages/CustomerServicePage'
import AgencyScreen from './pages/AgencyScreen'
import CreateAgencyPage from './pages/CreateAgencyPage'
import JoinAgencyScreen from './pages/JoinAgencyScreen'
import AgentInfoScreen from './pages/AgentInfoScreen'
import AgencyManagementScreen from './pages/AgencyManagementScreen'
import AgencyCenterScreen from './pages/AgencyCenterScreen'
import InviteHostScreen from './pages/InviteHostScreen'
import CoinSellerScreen from './pages/CoinSellerScreen'
import RechargeScreen from './pages/RechargeScreen'
import OfflineTopUpScreen from './pages/OfflineTopUpScreen'
import DiamondRecordsScreen from './pages/DiamondRecordsScreen'
import AgentTopUpScreen from './pages/AgentTopUpScreen'
import GrabOrdersScreen from './pages/GrabOrdersScreen'
import MyOrdersScreen from './pages/MyOrdersScreen'
import RandomVideoCallPage from './pages/RandomVideoCallPage'
import CallManagementScreen from './pages/CallManagementScreen'
import ShopPage from './pages/ShopPage'
import InviteFriendsPage from './pages/InviteFriendsPage'
import InvitePage from './pages/InvitePage'
import RewardsPage from './pages/RewardsPage'
import VIPPage from './pages/VIPPage'
import WalletPage from './pages/WalletPage'
import LiveDataPage from './pages/LiveDataPage'
import CoinGrabPage from './pages/CoinGrabPage'
import DiamondTradingPage from './pages/DiamondTradingPage'
import AddHostPage from './pages/AddHostPage'

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [navigationHistory, setNavigationHistory] = useState<string[]>(['splash'])

  const navigateTo = (screen: string) => {
    setNavigationHistory(prev => [...prev, screen])
    setCurrentScreen(screen)
  }

  const navigateBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory]
      newHistory.pop() // Remove current screen
      const previousScreen = newHistory[newHistory.length - 1]
      setNavigationHistory(newHistory)
      setCurrentScreen(previousScreen)
    }
  }

  const navigateToWithHistory = (screen: string) => {
    navigateTo(screen)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onNext={() => navigateTo('choose-account')} onMoreLogin={() => navigateTo('more-login')} />
      case 'choose-account':
        return <ChooseAccountScreen onNext={() => navigateTo('signup')} onBack={() => navigateBack()} />
      case 'more-login':
        return <MoreLoginScreen onNext={() => navigateTo('signup')} onBack={() => navigateBack()} />
      case 'signup':
        return <SignUpScreen onNext={() => navigateTo('verify')} />
      case 'verify':
        return <VerifyScreen onNext={() => navigateTo('signup-phone')} />
      case 'signup-phone':
        return <SignUpWithPhoneScreen onNext={() => navigateTo('complete')} />
      case 'complete':
        return <CompleteProfileScreen onNext={() => navigateTo('signin')} />
      case 'signin':
        return <SignInScreen onNext={() => navigateTo('home')} onBack={() => navigateBack()} />
      case 'home':
        return <HomeScreen onNavigate={(screen) => navigateToWithHistory(screen)} />
      case 'search':
        return <SearchScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'country':
        return <CountryScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'party-room':
        return <PartyRoomScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'multi':
        return <MultiScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'pk':
        return <PKScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'user-live':
        return <UserLiveScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'audio-party':
        return <AudioPartyRoomScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'gift':
        return <GiftPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'host-profile':
        return <HostProfilePage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agency-coin-profile':
        return <AgencyCoinProfilePage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'user-host-audio':
        return <UserHostAudioPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'audio-party-room':
        return <AudioPartyRoomPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'room-tools':
        return <RoomToolsPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'parrot':
        return <ParrotScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'live-setup':
        return <LiveSetupPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'live-streaming':
        return <LiveStreamingPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'video-call-tools':
        return <VideoCallToolsPage onNavigate={(screen) => navigateToWithHistory(screen)} />
      case 'moments':
        return <MomentsFeedPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'video-feed':
        return <VideoFeedPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'messages':
        return <MessagesPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'chat-screen':
        return <ChatScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'profile':
        return <ProfileScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'profile-edit':
        return <ProfileEditPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'edit-profile-form':
        return <EditProfileFormPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'rich-level':
        return <RichLevelPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'host-level':
        return <HostLevelPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'leaderboard':
        return <LeaderboardPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'authentication':
        return <AuthenticationPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'photo-upload':
        return <PhotoUploadPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'phone-binding':
        return <PhoneBindingPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'customer-service':
        return <CustomerServicePage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'settings':
        return <SettingsPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'about-rio':
        return <AboutWorldPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agency':
        return <AgencyScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'create-agency':
        return <CreateAgencyPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'join-agency':
        return <JoinAgencyScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agent-info':
        return <AgentInfoScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agency-management':
        return <AgencyManagementScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agency-center':
        return <AgencyCenterScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'invite-host':
        return <InviteHostScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'coin-seller':
        return <CoinSellerScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'recharge':
        return <RechargeScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'offline-topup':
        return <OfflineTopUpScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'diamond-records':
        return <DiamondRecordsScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'agent-topup':
        return <AgentTopUpScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'grab-orders':
        return <GrabOrdersScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'my-orders':
        return <MyOrdersScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'random-video-call':
        return <RandomVideoCallPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'call-management':
        return <CallManagementScreen onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'shop':
        return <ShopPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'invite-friends':
        return <InviteFriendsPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'invite':
        return <InvitePage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'rewards':
        return <RewardsPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'vip':
        return <VIPPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'wallet':
        return <WalletPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'live-data':
        return <LiveDataPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'coin-grab':
        return <CoinGrabPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'diamond-trading':
        return <DiamondTradingPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      case 'add-host':
        return <AddHostPage onNavigate={(screen) => navigateToWithHistory(screen)} onBack={() => navigateBack()} />
      default:
        return <SplashScreen onNext={() => navigateTo('choose-account')} onMoreLogin={() => navigateTo('more-login')} />
    }
  }

  return (
    <div 
      className="min-h-screen w-full mx-auto bg-gray-100 flex items-center justify-center"
      style={{
        maxWidth: '430px',
        opacity: 1
      }}
    >
      <div className="w-full h-full min-h-screen relative">
        {renderScreen()}
      </div>
    </div>
  )
}

export default App