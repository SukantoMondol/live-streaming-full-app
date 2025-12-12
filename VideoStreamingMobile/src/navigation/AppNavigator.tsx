import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- Auth Screens ---
import SplashScreen from '../screens/auth/SplashScreen';
import SignInScreen from '../screens/auth/SignInScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import SignUpWithPhoneScreen from '../screens/auth/SignUpWithPhoneScreen';
import VerifyScreen from '../screens/auth/VerifyScreen';
import ChooseAccountScreen from '../screens/auth/ChooseAccountScreen';
import MoreLoginScreen from '../screens/auth/MoreLoginScreen';
import CompleteProfileScreen from '../screens/auth/CompleteProfileScreen';
import AuthenticationPage from '../screens/auth/AuthenticationPage';
import PhoneBindingPage from '../screens/auth/PhoneBindingPage';

// --- Main Screens (Tabs) ---
import HomeScreen from '../screens/main/HomeScreen';
import VideoFeedPage from '../screens/main/VideoFeedPage';
import MessagesPage from '../screens/main/MessagesPage';
import ProfileScreen from '../screens/profile/ProfileScreen';
// Using UserLiveScreen as the "Live" center button target logic for now, or LiveSetupPage
import LiveSetupPage from '../screens/live/LiveSetupPage';

// --- Other Main Screens ---
import SearchScreen from '../screens/main/SearchScreen';
import CountryScreen from '../screens/main/CountryScreen';
import ChatScreen from '../screens/main/ChatScreen';
import LeaderboardPage from '../screens/main/LeaderboardPage';
import MomentsFeedPage from '../screens/main/MomentsFeedPage';
import ParrotScreen from '../screens/main/ParrotScreen';

// --- Profile Screens ---
import SettingsPage from '../screens/profile/SettingsPage';
import CustomerServicePage from '../screens/profile/CustomerServicePage';
import AboutWorldPage from '../screens/profile/AboutWorldPage';
import ProfileEditPage from '../screens/profile/ProfileEditPage';
import EditProfileFormPage from '../screens/profile/EditProfileFormPage';
import HostProfilePage from '../screens/profile/HostProfilePage';
import RichLevelPage from '../screens/profile/RichLevelPage';
import HostLevelPage from '../screens/profile/HostLevelPage';
import PhotoUploadPage from '../screens/profile/PhotoUploadPage';
import JoinAgencyScreen from '../screens/profile/JoinAgencyScreen';

// --- Commerce Screens ---
import RechargeScreen from '../screens/commerce/RechargeScreen';
import WalletPage from '../screens/commerce/WalletPage';
import ShopPage from '../screens/commerce/ShopPage';
import VIPPage from '../screens/commerce/VIPPage';
import RewardsPage from '../screens/commerce/RewardsPage';
import GiftPage from '../screens/commerce/GiftPage';

// --- Financial Screens ---
import CoinGrabPage from '../screens/financial/CoinGrabScreen';
import DiamondTradingPage from '../screens/financial/DiamondTradingScreen';
import CoinSellerScreen from '../screens/financial/CoinSellerScreen';
import OfflineTopUpScreen from '../screens/financial/OfflineTopUpScreen';
import DiamondRecordsScreen from '../screens/financial/DiamondRecordsScreen';
import MyOrdersScreen from '../screens/financial/MyOrdersScreen';
// import RewardsScreen from '../screens/financial/RewardsScreen'; // Duplicated name?

// --- Agency Screens ---
import AgencyScreen from '../screens/agency/AgencyScreen';
import CreateAgencyPage from '../screens/agency/CreateAgencyPage';
import AgentInfoScreen from '../screens/agency/AgentInfoScreen';
import AgencyManagementScreen from '../screens/agency/AgencyManagementScreen';
import AgencyCenterScreen from '../screens/agency/AgencyCenterScreen';
import AgencyCoinProfilePage from '../screens/agency/AgencyCoinProfilePage';
import InviteHostScreen from '../screens/agency/InviteHostScreen';
import AgentTopUpScreen from '../screens/agency/AgentTopUpScreen';
import AddHostPage from '../screens/agency/AddHostPage';

// --- Live Screens ---
import UserLiveScreen from '../screens/live/UserLiveScreen';
import LiveStreamingPage from '../screens/live/LiveStreamingPage';
import PartyRoomScreen from '../screens/live/PartyRoomScreen';
import AudioPartyRoomScreen from '../screens/live/AudioPartyRoomScreen';
import AudioPartyRoomPage from '../screens/live/AudioPartyRoomPage';
import UserHostAudioPage from '../screens/live/UserHostAudioPage';
import MultiScreen from '../screens/live/MultiScreen';
import PKScreen from '../screens/live/PKScreen';
import VideoCallToolsPage from '../screens/live/VideoCallToolsPage';
import LiveDataPage from '../screens/live/LiveDataPage';
import RandomVideoCallPage from '../screens/live/RandomVideoCallPage';

// --- Settings Sub-Screens ---
import AccountSecurityScreen from '../screens/settings/AccountSecurityScreen';
import PrivacySettingsScreen from '../screens/settings/PrivacySettingsScreen';
import AboutUsScreen from '../screens/settings/AboutUsScreen';
import FeedbackScreen from '../screens/settings/FeedbackScreen';
import BlacklistScreen from '../screens/settings/BlacklistScreen';

const Stack = createNativeStackNavigator();

const _renderIcon = (routeName: string, selectedTab: string) => {
        let icon = '';

        switch (routeName) {
                case 'Home':
                        icon = 'home';
                        break;
                case 'Video':
                        icon = 'videocam';
                        break;
                case 'Live':
                        icon = 'radio'; // Should not be hit for center button usually
                        break;
                case 'Messages':
                        icon = 'chatbubbles';
                        break;
                case 'Profile':
                        icon = 'person';
                        break;
        }

        return (
                <Ionicons
                        name={icon as any}
                        size={25}
                        color={routeName === selectedTab ? '#8B5CF6' : 'gray'}
                />
        );
};

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function MainTabs() {
        return (
                <Tab.Navigator
                        screenOptions={({ route }) => ({
                                headerShown: false,
                                tabBarStyle: {
                                        display: 'none',
                                },
                                tabBarActiveTintColor: '#8B5CF6',
                                tabBarInactiveTintColor: 'gray',
                                tabBarIcon: ({ focused, color, size }) => {
                                        let iconName;

                                        if (route.name === 'Home') {
                                                iconName = focused ? 'home' : 'home-outline';
                                        } else if (route.name === 'Video') {
                                                iconName = focused ? 'videocam' : 'videocam-outline';
                                        } else if (route.name === 'LiveSetup') {
                                                iconName = focused ? 'radio' : 'radio-outline';
                                        } else if (route.name === 'Messages') {
                                                iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                                        } else if (route.name === 'Profile') {
                                                iconName = focused ? 'person' : 'person-outline';
                                        }

                                        // You can return any component that you like here!
                                        return <Ionicons name={iconName as any} size={size} color={color} />;
                                },
                        })}
                >
                        <Tab.Screen name="Home" component={HomeScreen} />
                        <Tab.Screen name="Video" component={VideoFeedPage} />
                        <Tab.Screen
                                name="LiveSetup"
                                component={LiveSetupPage}
                                options={{
                                        tabBarLabel: 'Live',
                                        // Optional: Make the center button distinctive if desired, but keeping standard for now
                                }}
                        />
                        <Tab.Screen name="Messages" component={MessagesPage} />
                        <Tab.Screen name="Profile" component={ProfileScreen} />
                </Tab.Navigator>
        );
}

// Wrapper to check auth state logic could be here,
// but for now we follow the Splash -> Navigate pattern.

export default function AppNavigator() {
        return (
                <NavigationContainer>
                        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
                                {/* --- Auth Group --- */}
                                <Stack.Screen name="Splash" component={SplashScreen} />
                                <Stack.Screen name="SignIn" component={SignInScreen} />
                                <Stack.Screen name="SignUp" component={SignUpScreen} />
                                <Stack.Screen name="SignUpWithPhone" component={SignUpWithPhoneScreen} />
                                <Stack.Screen name="Verify" component={VerifyScreen} />
                                <Stack.Screen name="ChooseAccount" component={ChooseAccountScreen} />
                                <Stack.Screen name="MoreLogin" component={MoreLoginScreen} />
                                <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
                                <Stack.Screen name="Authentication" component={AuthenticationPage} />
                                <Stack.Screen name="PhoneBinding" component={PhoneBindingPage} />

                                {/* --- Main App Entry --- */}
                                <Stack.Screen name="MainTabs" component={MainTabs} />

                                {/* --- Other Screens (Global Stack) --- */}
                                {/* Main */}
                                <Stack.Screen name="Search" component={SearchScreen} />
                                <Stack.Screen name="Country" component={CountryScreen} />
                                <Stack.Screen name="Chat" component={ChatScreen} />
                                <Stack.Screen name="Leaderboard" component={LeaderboardPage} />
                                <Stack.Screen name="Moments" component={MomentsFeedPage} />
                                <Stack.Screen name="Parrot" component={ParrotScreen} />
                                <Stack.Screen name="VideoFeed" component={VideoFeedPage} />

                                {/* Live */}
                                <Stack.Screen name="UserLive" component={UserLiveScreen} />
                                <Stack.Screen name="LiveStreaming" component={LiveStreamingPage} />
                                <Stack.Screen name="PartyRoom" component={PartyRoomScreen} />
                                <Stack.Screen name="AudioPartyRoom" component={AudioPartyRoomScreen} />
                                <Stack.Screen name="AudioPartyRoomPage" component={AudioPartyRoomPage} />
                                <Stack.Screen name="UserHostAudio" component={UserHostAudioPage} />
                                <Stack.Screen name="Multi" component={MultiScreen} />
                                <Stack.Screen name="PK" component={PKScreen} />
                                <Stack.Screen name="VideoCallTools" component={VideoCallToolsPage} />
                                <Stack.Screen name="LiveData" component={LiveDataPage} />
                                <Stack.Screen name="RandomVideoCall" component={RandomVideoCallPage} />

                                {/* Profile/Settings */}
                                <Stack.Screen name="Settings" component={SettingsPage} />
                                <Stack.Screen name="AccountSecurity" component={AccountSecurityScreen} />
                                <Stack.Screen name="PrivacySettings" component={PrivacySettingsScreen} />
                                <Stack.Screen name="AboutUs" component={AboutUsScreen} />
                                <Stack.Screen name="Feedback" component={FeedbackScreen} />
                                <Stack.Screen name="Blacklist" component={BlacklistScreen} />
                                <Stack.Screen name="CustomerService" component={CustomerServicePage} />
                                <Stack.Screen name="AboutWorld" component={AboutWorldPage} />
                                <Stack.Screen name="ProfileEdit" component={ProfileEditPage} />
                                <Stack.Screen name="EditProfileForm" component={EditProfileFormPage} />
                                <Stack.Screen name="HostProfile" component={HostProfilePage} />
                                <Stack.Screen name="RichLevel" component={RichLevelPage} />
                                <Stack.Screen name="HostLevel" component={HostLevelPage} />
                                <Stack.Screen name="PhotoUpload" component={PhotoUploadPage} />
                                <Stack.Screen name="JoinAgency" component={JoinAgencyScreen} />

                                {/* Commerce/Financial */}
                                <Stack.Screen name="Recharge" component={RechargeScreen} />
                                <Stack.Screen name="Wallet" component={WalletPage} />
                                <Stack.Screen name="Shop" component={ShopPage} />
                                <Stack.Screen name="VIP" component={VIPPage} />
                                <Stack.Screen name="Rewards" component={RewardsPage} />
                                <Stack.Screen name="Gift" component={GiftPage} />
                                <Stack.Screen name="CoinGrab" component={CoinGrabPage} />
                                <Stack.Screen name="DiamondTrading" component={DiamondTradingPage} />
                                <Stack.Screen name="CoinSeller" component={CoinSellerScreen} />
                                <Stack.Screen name="OfflineTopUp" component={OfflineTopUpScreen} />
                                <Stack.Screen name="DiamondRecords" component={DiamondRecordsScreen} />
                                <Stack.Screen name="MyOrders" component={MyOrdersScreen} />

                                {/* Agency */}
                                <Stack.Screen name="Agency" component={AgencyScreen} />
                                <Stack.Screen name="CreateAgency" component={CreateAgencyPage} />
                                <Stack.Screen name="AgentInfo" component={AgentInfoScreen} />
                                <Stack.Screen name="AgencyManagement" component={AgencyManagementScreen} />
                                <Stack.Screen name="AgencyCenter" component={AgencyCenterScreen} />
                                <Stack.Screen name="AgencyCoinProfile" component={AgencyCoinProfilePage} />
                                <Stack.Screen name="InviteHost" component={InviteHostScreen} />
                                <Stack.Screen name="AgentTopUp" component={AgentTopUpScreen} />
                                <Stack.Screen name="AddHost" component={AddHostPage} />

                        </Stack.Navigator>
                </NavigationContainer>
        );
}

const styles = StyleSheet.create({
        container: {
                flex: 1,
                padding: 20,
        },
});
