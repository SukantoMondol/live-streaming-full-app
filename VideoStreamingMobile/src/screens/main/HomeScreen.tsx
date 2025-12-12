import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons'; // Using common icons
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    withSequence
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';

import Constants from 'expo-constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import liveService, { LiveStream } from '../../services/live.service';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
    navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Explore');
    const [selectedCountry, setSelectedCountry] = useState('Philippines');
    const [liveStreams, setLiveStreams] = useState<LiveStream[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    // Animation values
    const rotation = useSharedValue(0);
    const scale = useSharedValue(1);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, { duration: 8000, easing: Easing.linear }),
            -1
        );
        scale.value = withRepeat(
            withSequence(
                withTiming(1.1, { duration: 1000 }),
                withTiming(1, { duration: 1000 })
            ),
            -1,
            true
        );

        // Load live streams
        loadLiveStreams();
    }, []);

    const loadLiveStreams = async () => {
        try {
            setLoading(true);
            const streams = await liveService.getActiveStreams();
            setLiveStreams(streams);
        } catch (error) {
            console.error('Failed to load live streams:', error);
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadLiveStreams();
        setRefreshing(false);
    };

    const animatedIconStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { rotate: `${rotation.value}deg` },
                { scale: scale.value }
            ]
        };
    });

    const onNavigate = (screen: string) => {
        // Map web routes to mobile screens
        if (screen === 'search') navigation.navigate('Search');
        if (screen === 'country') navigation.navigate('Country');
        if (screen === 'user-live') navigation.navigate('UserLive');
        if (screen === 'profile') navigation.navigate('Profile');
        if (screen === 'messages') navigation.navigate('Messages');
        if (screen === 'parrot') navigation.navigate('Parrot');
        if (screen === 'moments') navigation.navigate('Moments');
        if (screen === 'random-video-call') navigation.navigate('RandomVideoCall');
        // Add other mappings as needed
    };

    const tabs = ['New', 'Explore', 'Party Room', 'Multi', 'PK'];

    const renderHeader = () => (
        <View style={[styles.headerContainer, { paddingTop: insets.top + 10 }]}>
            <View style={styles.topBar}>
                {/* Logo */}
                <View style={styles.logoContainer}>
                    <Text style={styles.logoText}>W</Text>
                </View>

                {/* Action Icons */}
                <View style={styles.actionIcons}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => onNavigate('search')}>
                        <Ionicons name="search" size={20} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <FontAwesome5 name="trophy" size={18} color="#FFD700" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Tabs */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabsScroll}
                contentContainerStyle={styles.tabsContainer}
            >
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        onPress={() => {
                            setActiveTab(tab);
                            if (tab === 'Party Room') navigation.navigate('PartyRoom');
                            if (tab === 'Multi') navigation.navigate('Multi');
                            if (tab === 'PK') navigation.navigate('PK');
                            if (tab === 'Explore') setActiveTab('Explore'); // Stay on Home/Explore
                        }}
                        style={[
                            styles.tabButton,
                            activeTab === tab && styles.activeTabButton
                        ]}
                    >
                        <Text style={[
                            styles.tabText,
                            activeTab === tab && styles.activeTabText
                        ]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Global & Country Section */}
            <View style={styles.globalSection}>
                <View style={styles.globalLabel}>
                    <Animated.View style={animatedIconStyle}>
                        <Ionicons name="planet" size={20} color="#8E5BFF" />
                    </Animated.View>
                    <Text style={styles.globalText}>Global</Text>
                </View>

                <View style={styles.countryButtons}>
                    <TouchableOpacity
                        style={[styles.countryBadge, selectedCountry === 'Philippines' && { backgroundColor: '#3B82F6' }]}
                        onPress={() => setSelectedCountry('Philippines')}
                    >
                        <Text style={styles.countryText}>🇵🇭 Philippines</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.countryBadge, selectedCountry === 'Turkey' && { backgroundColor: '#EF4444' }]}
                        onPress={() => setSelectedCountry('Turkey')}
                    >
                        <Text style={styles.countryText}>🇹🇷 Turkey</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.moreCountryButton}>
                        <Ionicons name="chevron-down" size={16} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    const renderStreamItem = ({ item }: { item: LiveStream }) => (
        <TouchableOpacity
            style={styles.streamCard}
            onPress={() => navigation.navigate('UserLive')}
        >
            {item.thumbnail ? (
                <Image source={{ uri: item.thumbnail }} style={styles.streamImage} resizeMode="cover" />
            ) : (
                <View style={[styles.streamImage, { backgroundColor: '#D9D9D9' }]} />
            )}

            <View style={styles.liveBadge}>
                <Text style={styles.liveText}>Live</Text>
            </View>

            <View style={styles.viewersBadge}>
                <Text style={styles.viewersText}>👁️ {item.viewers}</Text>
            </View>

            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.streamOverlay}
            >
                <Text style={styles.streamName} numberOfLines={1}>{item.host?.nickname || item.title}</Text>
            </LinearGradient>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {renderHeader()}

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
                }
            >
                {/* Banner */}
                <Animated.View style={styles.bannerContainer}>
                    <Image
                        source={require('../../../assets/my_create_bj 1.png')}
                        style={styles.bannerImage}
                        resizeMode="cover"
                    />
                </Animated.View>

                {/* Grid */}
                {loading ? (
                    <View style={{ padding: 40, alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#fff" />
                        <Text style={{ color: '#fff', marginTop: 10 }}>Loading streams...</Text>
                    </View>
                ) : liveStreams.length === 0 ? (
                    <View style={{ padding: 40, alignItems: 'center' }}>
                        <Text style={{ color: '#fff', fontSize: 16 }}>No live streams available</Text>
                    </View>
                ) : (
                    <View style={styles.gridContainer}>
                        {liveStreams.map(item => (
                            <View key={item.id} style={{ width: '48%', marginBottom: 15 }}>
                                {renderStreamItem({ item })}
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>



            {/* Footer */}
            <FooterBar onNavigate={onNavigate} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        paddingHorizontal: 16,
        paddingBottom: 10,
        zIndex: 10,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    logoContainer: {
        width: 32,
        height: 32,
        backgroundColor: 'white',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        color: '#7C3AED',
        fontWeight: 'bold',
        fontSize: 18,
    },
    actionIcons: {
        flexDirection: 'row',
        gap: 10,
    },
    iconButton: {
        width: 40,
        height: 34,
        backgroundColor: '#463250',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    tabsScroll: {
        marginBottom: 15,
    },
    tabsContainer: {
        paddingRight: 20,
        gap: 8,
    },
    tabButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: 'rgba(31, 41, 55, 0.6)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    activeTabButton: {
        backgroundColor: '#B8EB85',
        borderColor: '#B8EB85',
    },
    tabText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    activeTabText: {
        color: '#166534',
    },
    globalSection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
        padding: 6,
        paddingHorizontal: 10,
    },
    globalLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    globalText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    countryButtons: {
        flexDirection: 'row',
        gap: 6,
    },
    countryBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
    },
    countryText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    moreCountryButton: {
        width: 24,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100, // Space for Footer
    },
    bannerContainer: {
        height: 120,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    streamCard: {
        width: '100%',
        aspectRatio: 3 / 4,
        backgroundColor: '#D9D9D9',
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
    },
    streamImage: {
        width: '100%',
        height: '100%',
    },
    liveBadge: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        backgroundColor: '#EF4444',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        zIndex: 2,
    },
    liveText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    viewersBadge: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        zIndex: 2,
    },
    viewersText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    streamOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40,
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    streamName: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600', // Moved text up
        marginBottom: 20,
        marginLeft: 0,
        textAlign: 'center',
        width: '100%'
    }
});

export default HomeScreen;
