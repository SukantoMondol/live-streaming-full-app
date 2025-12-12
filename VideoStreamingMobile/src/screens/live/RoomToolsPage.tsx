import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, ImageBackground, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

interface RoomToolsPageProps {
    navigation: any;
    route: any;
}

const RoomToolsPage: React.FC<RoomToolsPageProps> = ({ navigation, route }) => {
    const insets = useSafeAreaInsets();
    const { host, viewerCount } = route.params || {};

    // Defaults if not provided
    const hostName = host?.nickname || "Streamer";
    const hostId = host?.id || "Unknown";
    const hostAvatar = host?.avatar ? { uri: host.avatar } : require('../../../assets/image2.png');
    const viewers = viewerCount || 0;

    const roomTools = [
        { name: 'Messages', icon: 'chatbubble-ellipses', color: '#60A5FA', iconColor: '#FCD34D' },
        { name: 'Sound', icon: 'volume-high', color: '#60A5FA', iconColor: '#FCD34D' },
        { name: 'Share', icon: 'share-social', color: '#60A5FA', iconColor: '#60A5FA' },
        { name: 'Report', icon: 'warning', color: '#60A5FA', iconColor: '#60A5FA' },
        { name: 'Effect&Msg', icon: 'flash', color: '#60A5FA', iconColor: 'white' },
        { name: 'Games', icon: 'game-controller', color: '#60A5FA', iconColor: '#FCD34D' },
    ];

    const playlistTools = [
        { name: 'Rewards', icon: 'gift', color: '#60A5FA', iconColor: '#FCD34D' },
        { name: 'Store', icon: 'cart', color: '#60A5FA', iconColor: '#FCD34D' },
        { name: 'VIP', icon: 'diamond', color: '#60A5FA', iconColor: '#FCD34D' },
        { name: 'Guardian', icon: 'shield-checkmark', color: '#60A5FA', iconColor: '#60A5FA' },
    ];

    return (
        <View style={styles.container}>
            {/* Background Image - Streamer */}
            <ImageBackground
                source={require('../../../assets/image1.png')}
                style={styles.backgroundImage}
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.8)']}
                    style={StyleSheet.absoluteFill}
                />

                {/* Top Controls */}
                <View style={[styles.topControls, { paddingTop: insets.top + 10 }]}>
                    {/* Streamer Info Capsule */}
                    <View style={styles.hostCapsule}>
                        <Image source={hostAvatar} style={styles.hostAvatar} />
                        <View>
                            <Text style={styles.hostName}>{hostName}</Text>
                            <Text style={styles.hostId}>ID: {hostId}</Text>
                        </View>
                        <TouchableOpacity style={styles.followBtn}>
                            <Ionicons name="add" size={16} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Viewer/Host Badges */}
                    <View style={styles.rightBadges}>
                        <View style={styles.rankBadge}>
                            <Ionicons name="shield" size={16} color="#FCD34D" />
                        </View>
                        <View style={styles.viewerAvatars}>
                            {[1, 2, 3].map((_, i) => (
                                <Image key={i} source={require('../../../assets/image1.png')} style={[styles.viewerAvatar, { marginLeft: i > 0 ? -8 : 0, zIndex: 3 - i }]} />
                            ))}
                        </View>
                        <View style={styles.viewerCount}>
                            <Text style={styles.viewerCountText}>+{viewers}</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
                            <Ionicons name="close" size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Earnings Display */}
                <View style={[styles.earningsCapsule, { top: insets.top + 70 }]}>
                    <Text style={styles.coinIcon}>🪙</Text>
                    <Text style={styles.earningsText}>100.10 k</Text>
                </View>

                {/* Bottom Sheet Overlay */}
                <View style={styles.bottomSheet}>
                    <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                    <View style={styles.bottomContent}>
                        {/* Room Tools Section */}
                        <Text style={styles.sectionTitle}>Room Tools</Text>
                        <View style={styles.gridContainer}>
                            {roomTools.map((tool, index) => (
                                <TouchableOpacity key={index} style={styles.toolItem}>
                                    <View style={[styles.iconCircle, { backgroundColor: 'rgba(59, 130, 246, 0.3)' }]}>
                                        <Ionicons name={tool.icon as any} size={24} color={tool.iconColor} />
                                    </View>
                                    <Text style={styles.toolName}>{tool.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Playlist Section */}
                        <Text style={styles.sectionTitle}>Playlist</Text>
                        <View style={styles.gridContainer}>
                            {playlistTools.map((tool, index) => (
                                <TouchableOpacity key={index} style={styles.toolItem}>
                                    <View style={[styles.iconCircle, { backgroundColor: 'rgba(59, 130, 246, 0.3)' }]}>
                                        <Ionicons name={tool.icon as any} size={24} color={tool.iconColor} />
                                    </View>
                                    <Text style={styles.toolName}>{tool.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Changed to space-between to push items to edges
        paddingHorizontal: 16,
        alignItems: 'flex-start',
    },
    hostCapsule: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        padding: 4,
        paddingRight: 10,
        gap: 8,
    },
    hostAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#4ADE80',
    },
    hostName: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    hostId: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 10,
    },
    followBtn: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#EC4899', // Pinkish
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightBadges: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    rankBadge: {
        width: 32,
        height: 32,
        backgroundColor: '#DC2626',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewerAvatars: {
        flexDirection: 'row',
    },
    viewerAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'white',
    },
    viewerCount: {
        height: 28,
        paddingHorizontal: 6,
        justifyContent: 'center',
    },
    viewerCountText: {
        color: 'white',
        fontWeight: 'bold',
    },
    closeBtn: {
        width: 32,
        height: 32,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    earningsCapsule: {
        position: 'absolute',
        left: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 4,
        gap: 4,
    },
    coinIcon: {
        fontSize: 14,
    },
    earningsText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        // Adjusted height logic or let content dictate padding
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden',
    },
    bottomContent: {
        padding: 24,
        paddingBottom: 40,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    sectionTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 16,
        marginTop: 8,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    toolItem: {
        width: '25%', // 4 columns roughly
        alignItems: 'center',
        marginBottom: 20,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    toolName: {
        color: 'white',
        fontSize: 12,
        textAlign: 'center',
    },
});

export default RoomToolsPage;
