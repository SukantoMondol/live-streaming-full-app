import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { videoService } from '../../services/video.service';

const { width } = Dimensions.get('window');

interface MomentsFeedPageProps {
    navigation: any;
}

const MomentsFeedPage: React.FC<MomentsFeedPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Follow');
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        loadPosts();
    }, [activeTab]);

    const loadPosts = async () => {
        try {
            setLoading(true);
            // In a real app, 'Follow' might fetch a different endpoint than 'Square'
            // For now, fetching all videos as moments
            const result = await videoService.getVideos(1, 20);

            // Map backend video to UI post format
            const mappedPosts = result.videos.map(v => ({
                id: v.id,
                user: {
                    name: v.user.nickname,
                    avatar: v.user.avatar ? { uri: v.user.avatar } : require('../../../assets/user.jpg'),
                },
                content: {
                    text: v.description,
                    image: v.thumbnailUrl ? { uri: v.thumbnailUrl } : require('../../../assets/img.png'),
                    images: v.thumbnailUrl ? [{ uri: v.thumbnailUrl }] : [] // Expanding to list if needed
                },
                stats: {
                    likes: 0,
                    comments: 0,
                    shares: 0,
                },
                timestamp: new Date(v.uploadDate).toLocaleDateString()
            }));

            setPosts(mappedPosts);
        } catch (error) {
            console.error('Failed to load moments:', error);
        } finally {
            setLoading(false);
        }
    };

    const onNavigate = (screen: string) => {
        // Basic mapping
        if (screen === 'video-feed') navigation.navigate('VideoFeed');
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

    const tabs = ['Follow', 'Video', 'Square'];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <LinearGradient
                colors={['#D1FAE5', '#E9D5FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <View style={styles.filterContainer}>
                    <View style={styles.tabsRow}>
                        {tabs.map(tab => (
                            <TouchableOpacity
                                key={tab}
                                onPress={() => {
                                    setActiveTab(tab);
                                    if (tab === 'Video') onNavigate('video-feed');
                                }}
                                style={[
                                    styles.tabButton,
                                    activeTab === tab ? styles.activeTabButton : styles.inactiveTabButton
                                ]}
                            >
                                <Text style={[styles.tabText, activeTab === tab ? styles.activeTabText : styles.inactiveTabText]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TouchableOpacity style={styles.searchButton} onPress={() => onNavigate('search')}>
                        <Ionicons name="search" size={24} color="#4B5563" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.pageTitle}>Moments</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {loading ? (
                    <View style={{ padding: 20, alignItems: 'center' }}>
                        <Text>Loading moments...</Text>
                    </View>
                ) : posts.length === 0 ? (
                    <View style={{ padding: 20, alignItems: 'center' }}>
                        <Text>No moments yet.</Text>
                    </View>
                ) : (
                    posts.map((post) => (
                        <View key={post.id} style={styles.postCard}>
                            <View style={styles.postHeader}>
                                <View style={styles.userInfo}>
                                    <Image source={post.user.avatar} style={styles.avatar} />
                                    <View>
                                        <Text style={styles.userName}>{post.user.name}</Text>
                                        <View style={styles.userBadges}>
                                            <Text style={styles.badgeEmoji}>❤️</Text>
                                            <Text style={styles.badgeEmoji}>😊</Text>
                                        </View>
                                    </View>
                                </View>
                                <TouchableOpacity>
                                    <Ionicons name="ellipsis-horizontal" size={24} color="#4B5563" />
                                </TouchableOpacity>
                            </View>

                            {post.content.text ? (
                                <View style={styles.postTextContent}>
                                    <Text style={styles.postText}>{post.content.text}</Text>
                                </View>
                            ) : null}

                            <View style={styles.postContent}>
                                <Image source={post.content.image} style={styles.postImageSingle} resizeMode="cover" />
                            </View>

                            <View style={styles.postFooter}>
                                <View style={styles.actions}>
                                    <TouchableOpacity style={styles.actionButton}>
                                        <Ionicons name="heart-outline" size={24} color="#EF4444" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.actionButton}>
                                        <Ionicons name="chatbubble-outline" size={24} color="#4B5563" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.actionButton}>
                                        <Ionicons name="paper-plane-outline" size={24} color="#4B5563" />
                                    </TouchableOpacity>
                                </View>
                                <Text style={styles.timestamp}>{post.timestamp}</Text>
                            </View>
                        </View>
                    ))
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
    header: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    tabsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    tabButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
    },
    activeTabButton: {
        backgroundColor: '#4ADE80',
        borderColor: '#4ADE80',
    },
    inactiveTabButton: {
        backgroundColor: 'transparent',
        borderColor: '#4ADE80',
    },
    tabText: {
        fontWeight: '600',
        fontSize: 14,
    },
    activeTabText: {
        color: 'white',
    },
    inactiveTabText: {
        color: '#22C55E',
    },
    searchButton: {
        padding: 8,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
        gap: 20,
    },
    postCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    postHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#eee',
    },
    userName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    userBadges: {
        flexDirection: 'row',
        gap: 4,
    },
    badgeEmoji: {
        fontSize: 12,
    },
    postContent: {
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingBottom: 15,
    },
    postImageSingle: {
        width: '70%',
        height: 200,
        borderRadius: 10,
    },
    postTextContent: {
        paddingHorizontal: 15,
        paddingBottom: 12,
    },
    postText: {
        fontSize: 14,
        color: '#1F2937',
    },
    postGridContent: {
        flexDirection: 'row',
        gap: 2,
        height: 250,
    },
    postGridImage: {
        flex: 1,
        height: '100%',
        resizeMode: 'cover',
    },
    postGridImageContainer: {
        flex: 1,
        position: 'relative',
    },
    moreOverlay: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    moreText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    iconsOverlay: {
        position: 'absolute',
        top: 10,
        left: 10,
        flexDirection: 'row',
        gap: 5,
    },
    iconBubble: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    postFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    actions: {
        flexDirection: 'row',
        gap: 20,
    },
    actionButton: {
        padding: 2,
    },
    timestamp: {
        fontSize: 12,
        color: '#6B7280',
    },
});

export default MomentsFeedPage;
