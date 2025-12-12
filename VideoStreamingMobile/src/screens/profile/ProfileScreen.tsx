import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import authService from '../../services/auth.service';
import userService from '../../services/user.service';
import * as Clipboard from 'expo-clipboard';

const { width } = Dimensions.get('window');

interface ProfileScreenProps {
    navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            setLoading(true);
            const currentUser = await authService.getCurrentUser();
            if (currentUser) {
                // Fetch full user data from backend
                const userData = await userService.getUser(currentUser.id);
                setUser(userData);
            }
        } catch (error) {
            console.error('Failed to load user data:', error);
            // Use cached user if API fails
            const cachedUser = await authService.getCurrentUser();
            setUser(cachedUser);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = async () => {
        if (user?.id) {
            await Clipboard.setStringAsync(user.id);
            Alert.alert('Copied!', 'User ID copied to clipboard');
        }
    };

    const onNavigate = (screen: string) => {
        // Basic mapping, assuming standard naming conventions in AppNavigator
        // Will need to be refined as other screens are implemented
        if (screen === 'recharge') navigation.navigate('Recharge');
        if (screen === 'authentication') navigation.navigate('Authentication');
        if (screen === 'rewards') navigation.navigate('Rewards');
        if (screen === 'shop') navigation.navigate('Shop');
        if (screen === 'leaderboard') navigation.navigate('Leaderboard');
        if (screen === 'vip') navigation.navigate('VIP');
        if (screen === 'call-management') navigation.navigate('CallManagement');
        if (screen === 'agency') navigation.navigate('Agency');
        if (screen === 'wallet') navigation.navigate('Wallet');
        if (screen === 'live-data') navigation.navigate('LiveData');
        if (screen === 'agency-management') navigation.navigate('AgencyManagement');
        if (screen === 'add-host') navigation.navigate('AddHost');
        if (screen === 'invite-friends') navigation.navigate('InviteFriends');
        if (screen === 'customer-service') navigation.navigate('CustomerService');
        if (screen === 'coin-grab') navigation.navigate('CoinGrab');
        if (screen === 'diamond-trading') navigation.navigate('DiamondTrading');
        if (screen === 'rich-level') navigation.navigate('RichLevel');
        if (screen === 'settings') navigation.navigate('Settings');
        if (screen === 'about-rio') navigation.navigate('AboutWorld');
        if (screen === 'profile-edit') navigation.navigate('ProfileEdit');

        // Main Tab Navigation Mappings (FooterBar)
        if (screen === 'search') navigation.navigate('Search');
        if (screen === 'country') navigation.navigate('Country');
        if (screen === 'user-live') navigation.navigate('UserLive');
        if (screen === 'profile') navigation.navigate('Profile');
        if (screen === 'messages') navigation.navigate('Messages');
        if (screen === 'parrot') navigation.navigate('Parrot');
        if (screen === 'moments') navigation.navigate('Moments');
        if (screen === 'random-video-call') navigation.navigate('RandomVideoCall');
    };

    const features = [
        // First Grid (2x4)
        { icon: 'cellphone', label: 'Recharge', color: '#3B82F6', type: 'mci', navigate: 'recharge' },
        { icon: 'check-decagram', label: 'Verification', color: '#22C55E', type: 'mci', navigate: 'authentication' },
        { icon: 'medal', label: 'Reward', color: '#EAB308', type: 'mci', navigate: 'rewards' },
        { icon: 'shopping', label: 'Shop', color: '#EF4444', type: 'mci', navigate: 'shop' },
        { icon: 'bag-personal', label: 'Backpack', color: '#F97316', type: 'mci' },
        { icon: 'clipboard-list', label: 'Ranking List', color: '#3B82F6', type: 'mci', navigate: 'leaderboard' },
        { icon: 'gamepad-variant', label: 'Game', color: '#6B7280', type: 'mci' },
        { icon: 'crown', label: 'VIP', color: '#000000', type: 'mci', navigate: 'vip', iconColor: '#FACC15' },

        // Second Grid
        { icon: 'phone-log', label: 'Call Management', color: '#3B82F6', type: 'mci', navigate: 'call-management' },
        { icon: 'office-building', label: 'My Agency', color: '#3B82F6', type: 'mci', navigate: 'agency' },
        { icon: 'wallet', label: 'Wallet', color: '#EAB308', type: 'mci', navigate: 'wallet' },
        { icon: 'cloud-upload', label: 'Live Data', color: '#3B82F6', type: 'mci', navigate: 'live-data' },

        // Third Grid
        { icon: 'office-building-cog', label: 'Agency Management', color: '#3B82F6', type: 'mci', navigate: 'agency-management' },
        { icon: 'account-plus', label: 'Add Host', color: '#3B82F6', type: 'mci', navigate: 'add-host' },
        { icon: 'account-multiple-plus', label: 'Invite Agent', color: '#EF4444', type: 'mci', navigate: 'invite-friends' },

        // Official Support
        { icon: 'headphones', label: 'Official Support', color: '#EAB308', type: 'mci', navigate: 'customer-service' },

        // Fourth Grid
        { icon: 'hand-coin', label: 'Coin Grab', color: '#EAB308', type: 'mci', navigate: 'coin-grab' },
        { icon: 'chart-bar', label: 'Diamond Trading', color: '#F97316', type: 'mci', navigate: 'diamond-trading' },

        // Fifth Grid
        { icon: 'chart-line', label: 'Level', color: '#3B82F6', type: 'mci', navigate: 'rich-level' },
        { icon: 'face-agent', label: 'Customer Service', color: '#EF4444', type: 'mci', navigate: 'customer-service' },
        { icon: 'cog', label: 'Setting', color: '#6B7280', type: 'mci', navigate: 'settings' },
        { icon: 'information', label: 'About World Live', color: '#EF4444', type: 'mci', navigate: 'about-rio' },
        { icon: 'account-arrow-right', label: 'Invite user', color: '#EF4444', type: 'mci', navigate: 'invite-friends' },
        { icon: 'auto-fix', label: 'Beauty Filter', color: '#3B82F6', type: 'mci' },
    ];

    const renderFeatureItem = ({ item }: any) => (
        <TouchableOpacity
            style={styles.featureItem}
            onPress={() => item.navigate && onNavigate(item.navigate)}
        >
            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons
                    name={item.icon}
                    size={24}
                    color={item.iconColor || 'white'}
                />
            </View>
            <Text style={styles.featureLabel}>{item.label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <LinearGradient
                colors={['#E8F8F0', '#F5E8FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
                showsVerticalScrollIndicator={false}
            >
                {loading ? (
                    <View style={{ padding: 40, alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#7C3AED" />
                        <Text style={{ marginTop: 10, color: '#6B7280' }}>Loading profile...</Text>
                    </View>
                ) : (
                    <>
                        {/* Profile Header */}
                        <View style={styles.profileHeader}>
                            <View style={styles.avatarContainer}>
                                <Image
                                    source={user?.avatar ? { uri: user.avatar } : require('../../../assets/Rectangle 22.png')}
                                    style={styles.avatar}
                                />
                                <TouchableOpacity
                                    style={styles.editButton}
                                    onPress={() => onNavigate('profile-edit')}
                                >
                                    <MaterialCommunityIcons name="pencil" size={16} color="#7C3AED" />
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.userName}>{user?.nickname || 'Loading...'}</Text>

                            <View style={styles.badgesContainer}>
                                <View style={[styles.badge, { backgroundColor: '#A855F7' }]}>
                                    <Text style={styles.badgeText}>👑 V 21</Text>
                                </View>
                                <View style={[styles.badge, { backgroundColor: '#EF4444' }]}>
                                    <Text style={styles.badgeText}>🛡️ 11</Text>
                                </View>
                                <View style={[styles.badge, { backgroundColor: '#F97316' }]}>
                                    <Text style={styles.badgeText}>⭐ VIP4</Text>
                                </View>
                            </View>

                            <View style={styles.idContainer}>
                                <Text style={styles.idText}>ID: {user?.id?.slice(0, 8) || '--------'}</Text>
                                <TouchableOpacity onPress={copyToClipboard}>
                                    <Ionicons name="copy-outline" size={14} color="#9CA3AF" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.statsContainer}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{user?.friendsCount || 0}</Text>
                                    <Text style={styles.statLabel}>Friend</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{user?.followingCount || 0}</Text>
                                    <Text style={styles.statLabel}>Followings</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{user?.followersCount || 0}</Text>
                                    <Text style={styles.statLabel}>Followers</Text>
                                </View>
                            </View>
                        </View>

                        {/* Currency Cards */}
                        <View style={styles.currencyContainer}>
                            <View style={[styles.currencyCard, { backgroundColor: '#DCFCE7' }]}>
                                <View style={[styles.currencyIcon, { backgroundColor: '#BFDBFE' }]}>
                                    <Text>💎</Text>
                                </View>
                                <View>
                                    <Text style={styles.currencyLabel}>Diamonds</Text>
                                    <Text style={styles.currencyValue}>{user?.diamonds?.toLocaleString() || '0'}</Text>
                                </View>
                            </View>

                            <View style={[styles.currencyCard, { backgroundColor: '#FEF9C3' }]}>
                                <View style={[styles.currencyIcon, { backgroundColor: '#FEF08A' }]}>
                                    <Text>🪙</Text>
                                </View>
                                <View>
                                    <Text style={styles.currencyLabel}>Coin</Text>
                                    <Text style={styles.currencyValue}>{user?.coins?.toLocaleString() || '0'}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Feature Grids */}
                        <View style={styles.featuresContainer}>
                            {/* Grid 1 */}
                            <View style={styles.gridSection}>
                                <View style={styles.gridRow}>
                                    {features.slice(0, 4).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                                <View style={styles.gridRow}>
                                    {features.slice(4, 8).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                            </View>

                            {/* Grid 2 */}
                            <View style={styles.gridSection}>
                                <View style={styles.gridRow}>
                                    {features.slice(8, 12).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                            </View>

                            {/* Grid 3 */}
                            <View style={styles.gridSection}>
                                <View style={styles.gridRow}>
                                    {features.slice(12, 15).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                                <View style={[styles.gridRow, { justifyContent: 'center', marginTop: 10 }]}>
                                    <View style={styles.gridItem}>{renderFeatureItem({ item: features[15] })}</View>
                                </View>
                            </View>

                            {/* Grid 4 */}
                            <View style={styles.gridSection}>
                                <View style={styles.gridRow}>
                                    {features.slice(16, 18).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                            </View>

                            {/* Grid 5 */}
                            <View style={styles.gridSection}>
                                <View style={styles.gridRow}>
                                    {features.slice(18, 22).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                                <View style={styles.gridRow}>
                                    {features.slice(22, 24).map((item, i) => <View key={i} style={styles.gridItem}>{renderFeatureItem({ item })}</View>)}
                                </View>
                            </View>
                        </View>
                    </>
                )}

            </ScrollView>
            <FooterBar onNavigate={onNavigate} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100, // Footer space
        paddingHorizontal: 16,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 4,
        borderColor: 'white',
    },
    editButton: {
        position: 'absolute',
        right: 0,
        top: 0,
        backgroundColor: '#D8B4FE',
        padding: 6,
        borderRadius: 15,
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    badgesContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 10,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10,
    },
    idContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 20,
    },
    idText: {
        color: '#4B5563',
        fontSize: 14,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 30,
        marginBottom: 10,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        fontSize: 12,
        color: '#6B7280',
    },
    currencyContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    currencyCard: {
        flex: 1,
        padding: 12,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    currencyIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    currencyLabel: {
        fontSize: 10,
        color: '#4B5563',
    },
    currencyValue: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    featuresContainer: {
        gap: 15,
    },
    gridSection: {
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 16,
        padding: 12,
        gap: 10,
    },
    gridRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    gridItem: {
        width: '25%', // 4 columns
        alignItems: 'center',
        marginBottom: 5,
    },
    featureItem: {
        alignItems: 'center',
        gap: 5,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    featureLabel: {
        fontSize: 10,
        color: '#374151',
        textAlign: 'center',
    },
});

export default ProfileScreen;
