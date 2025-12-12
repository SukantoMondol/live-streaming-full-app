import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface ParrotScreenProps {
    navigation: any;
}

const ParrotScreen: React.FC<ParrotScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Popular');

    const onNavigate = (screen: string) => {
        // Basic mapping
        if (screen === 'live-setup') navigation.navigate('LiveSetup');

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

    const tabs = ['Popular', 'New', 'Friends'];

    const users = [
        { id: 1, name: 'Rupesh Kumar', status: 'Live', bgColor: '#EF4444', avatar: require('../../../assets/Rectangle 22.png') }, // red-500
        { id: 2, name: 'Priya Sharma', status: 'Live', bgColor: '#22C55E', avatar: require('../../../assets/Rectangle 22.png') }, // green-500
        { id: 3, name: 'Amit Singh', status: 'Live', bgColor: '#F97316', avatar: require('../../../assets/Rectangle 22.png') }, // orange-500
        { id: 4, name: 'Sneha Patel', status: 'Live', bgColor: '#EC4899', avatar: require('../../../assets/Rectangle 22.png') }, // pink-500
        { id: 5, name: 'Rajesh Kumar', status: 'Live', bgColor: '#B91C1C', avatar: require('../../../assets/Rectangle 22.png') }, // red-700
        { id: 6, name: 'Anita Verma', status: 'Live', bgColor: '#06B6D4', avatar: require('../../../assets/Rectangle 22.png') }, // cyan-500
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#8B5CF6', '#A855F7', '#C084FC']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <View style={styles.topBar}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>Live Streams</Text>
                    </View>

                    <View style={styles.langIcons}>
                        <View style={styles.iconBadge}>
                            <Text style={styles.flagText}>🇺🇸</Text>
                        </View>
                        <View style={styles.iconBadge}>
                            <Text style={styles.flagText}>🌍</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.tabsContainer}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            style={[
                                styles.tabButton,
                                activeTab === tab ? styles.activeTabButton : styles.inactiveTabButton
                            ]}
                        >
                            <Text style={styles.tabText}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.userList}>
                    {users.map((user) => (
                        <View
                            key={user.id}
                            style={[
                                styles.userCard,
                                { backgroundColor: user.bgColor } // In RN, mixing opacity with solid bg needs adjust or rgba
                            ]}
                        >
                            <View style={styles.userCardInner}>
                                <View style={styles.avatarContainer}>
                                    <Image source={user.avatar} style={styles.avatar} />
                                </View>
                                <View style={styles.userInfo}>
                                    <Text style={styles.userName}>{user.name}</Text>
                                    <Text style={styles.userStatus}>{user.status}</Text>
                                </View>
                                <View style={styles.liveIndicator}>
                                    <View style={styles.liveDot} />
                                </View>
                            </View>

                            {/* Add a subtle overlay for glass effect imitation if needed */}
                            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.1)' }]} pointerEvents="none" />
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Floating Action Buttons */}
            <View style={styles.fabContainer}>
                <View style={styles.fabItem}>
                    <TouchableOpacity
                        style={[styles.fabButton, { backgroundColor: '#EF4444' }]}
                        onPress={() => onNavigate('live-setup')}
                    >
                        <Ionicons name="videocam" size={30} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.fabLabel}>Live</Text>
                </View>

                <View style={styles.fabItem}>
                    <TouchableOpacity style={[styles.fabButton, { backgroundColor: '#9333EA' }]}>
                        <Ionicons name="people" size={30} color="#E9D5FF" />
                    </TouchableOpacity>
                    <Text style={styles.fabLabel}>Multi Live</Text>
                </View>

                <View style={styles.fabItem}>
                    <TouchableOpacity style={[styles.fabButton, { backgroundColor: '#22C55E' }]}>
                        <Text style={{ fontSize: 24 }}>🎉</Text>
                    </TouchableOpacity>
                    <Text style={styles.fabLabel}>Party Room</Text>
                </View>
            </View>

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
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    titleContainer: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 8,
    },
    titleText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    langIcons: {
        flexDirection: 'row',
        gap: 10,
    },
    iconBadge: {
        width: 32,
        height: 32,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    flagText: {
        fontSize: 16,
    },
    tabsContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    tabButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 2,
    },
    activeTabButton: {
        backgroundColor: '#22C55E',
        borderColor: '#4ADE80',
    },
    inactiveTabButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderColor: 'transparent',
    },
    tabText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    userList: {
        gap: 15,
    },
    userCard: {
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        height: 90,
    },
    userCardInner: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        height: '100%',
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        overflow: 'hidden',
        marginRight: 15,
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    userStatus: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    liveIndicator: {
        width: 24,
        height: 24,
        backgroundColor: '#22C55E',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    liveDot: {
        width: 8,
        height: 8,
        backgroundColor: 'white',
        borderRadius: 4,
    },
    fabContainer: {
        position: 'absolute',
        right: 20,
        top: '50%',
        transform: [{ translateY: -100 }], // Adjust center
        gap: 20,
        zIndex: 20,
    },
    fabItem: {
        alignItems: 'center',
    },
    fabButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    fabLabel: {
        color: 'white',
        fontSize: 12,
        fontWeight: '500',
        marginTop: 5,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    }
});

export default ParrotScreen;
