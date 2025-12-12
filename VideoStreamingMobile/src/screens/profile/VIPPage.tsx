import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';
import Svg, { Path, Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface VIPPageProps {
    navigation: any;
}

const VIPPage: React.FC<VIPPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Diamond VIP');
    const [balance, setBalance] = useState({ diamonds: 0, coins: 0 });

    useEffect(() => {
        fetchBalance();
    }, []);

    const fetchBalance = async () => {
        try {
            const user = await authService.getCurrentUser();
            if (user) {
                const bal = await walletService.getBalance(user.id);
                setBalance(bal);
            }
        } catch (error) {
            console.error('Error fetching balance:', error);
        }
    };

    const onNavigate = (screen: string) => {
        if (screen === 'home') navigation.navigate('MainTabs', { screen: 'Home' });
    };

    const getGradientColors = (): readonly [string, string, ...string[]] => {
        if (activeTab === 'Super VIP') return ['#3D2B1E', '#2A1A0F', '#1A0F08'];
        if (activeTab === 'Diamond VIP') return ['#2D1B4E', '#1A0F3D', '#0D0820'];
        return ['#1E3A8A', '#1E40AF', '#172554']; // Normal VIP colors
    };

    const getVIPLevelName = () => {
        if (activeTab === 'Diamond VIP') return 'Vip 3';
        if (activeTab === 'Super VIP') return 'Vip 2';
        return 'Vip 1';
    };

    // Privileges Data (Simulated)
    const privileges = [
        { id: 1, name: 'VIP Level', icon: '💎' },
        { id: 2, name: 'Vip Avatar', icon: '👑' },
        { id: 3, name: 'Entry Permit', icon: '🎫' },
        { id: 4, name: 'Bubble', icon: '💬' },
        { id: 5, name: 'Special Gift', icon: '🎁' },
        { id: 6, name: 'Medal', icon: '🏅' },
        { id: 7, name: 'Frame', icon: '🖼️' },
        { id: 8, name: 'Vehicle', icon: '🏎️' },
        { id: 9, name: 'Exclusive', icon: '✨' },
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={getGradientColors()}
                style={StyleSheet.absoluteFill}
            />

            {/* Decorative Background SVGs */}
            <View style={styles.bgDecorationRight}>
                <Svg width="200" height="200" viewBox="0 0 200 200">
                    <Circle cx="100" cy="100" r="80" stroke="#9B59B6" strokeWidth="2" opacity="0.5" />
                    <Circle cx="100" cy="100" r="50" stroke="#4A90E2" strokeWidth="2" opacity="0.3" />
                </Svg>
            </View>

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>VIP</Text>
                <View style={styles.balanceTag}>
                    <Text style={{ fontSize: 12, color: 'white' }}>💎 {balance.diamonds}</Text>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {['Normal VIP', 'Super VIP', 'Diamond VIP'].map(tab => (
                    <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tabBtn}>
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
                        {activeTab === tab && <View style={styles.activeLine} />}
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Main Visual Emblem */}
                <View style={styles.emblemContainer}>
                    <View style={styles.emblemCircle}>
                        <View style={[styles.innerCircle, activeTab === 'Diamond VIP' && { borderColor: '#A855F7' }]} />
                        <View style={styles.iconWrapper}>
                            <Text style={{ fontSize: 60 }}>
                                {activeTab === 'Diamond VIP' ? '💎' : activeTab === 'Super VIP' ? '🏆' : '👑'}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.levelBadge}>
                        <Text style={{ fontSize: 20 }}>💎</Text>
                        <Text style={styles.levelText}>{getVIPLevelName()}</Text>
                    </View>
                    <Text style={styles.promoText}>Upgrade VIP and Enjoy Exclusive Benefits</Text>
                </View>

                {/* Privileges Grid */}
                <View style={styles.gridContainer}>
                    {privileges.map(p => (
                        <View key={p.id} style={styles.gridItem}>
                            <Text style={{ fontSize: 32, marginBottom: 8 }}>{p.icon}</Text>
                            <Text style={styles.gridItemText}>{p.name}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Sticky Bottom Footer */}
            <View style={[styles.stickyFooter, { paddingBottom: insets.bottom + 10 }]}>
                <View style={styles.footerContent}>
                    <Text style={styles.footerLabel}>Privileges available</Text>
                    <TouchableOpacity
                        style={styles.buyBtn}
                        onPress={async () => {
                            try {
                                const level = activeTab === 'Diamond VIP' ? 3 : activeTab === 'Super VIP' ? 2 : 1;
                                const cost = 120000; // Example cost, should be dynamic based on level
                                const result = await walletService.purchaseVIP(level, cost);
                                if (result.success) {
                                    alert(result.message);
                                    fetchBalance();
                                }
                            } catch (e) {
                                console.error(e);
                                alert('Purchase failed: Insufficient diamonds');
                            }
                        }}
                    >
                        <LinearGradient
                            colors={['#FFB6C1', '#FFD700'] as const}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={StyleSheet.absoluteFill}
                        />
                        <Text style={styles.buyBtnText}>💎 120000</Text>
                    </TouchableOpacity>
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
    bgDecorationRight: {
        position: 'absolute',
        top: 50,
        right: -50,
        opacity: 0.2,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 15,
        zIndex: 10,
    },
    backButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    balanceTag: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    tabContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 20,
    },
    tabBtn: {
        paddingBottom: 8,
        position: 'relative',
    },
    tabText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 14,
        fontWeight: '600',
    },
    activeTabText: {
        color: 'white',
        fontWeight: 'bold',
    },
    activeLine: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: 'white',
    },
    scrollContent: {
        paddingBottom: 150,
        alignItems: 'center',
    },
    emblemContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 40,
    },
    emblemCircle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        position: 'relative',
    },
    innerCircle: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    iconWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    levelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    levelText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    promoText: {
        color: '#D8B4FE',
        fontSize: 12,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
        paddingHorizontal: 16,
    },
    gridItem: {
        width: (width - 60) / 3,
        aspectRatio: 1,
        backgroundColor: 'rgba(30, 58, 138, 0.4)', // blue-900/40
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(29, 78, 216, 0.4)', // blue-700/40
        justifyContent: 'center',
        alignItems: 'center',
    },
    gridItemText: {
        color: 'white',
        fontSize: 10,
        textAlign: 'center',
    },
    stickyFooter: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: 20,
        paddingTop: 16,
        zIndex: 50,
    },
    footerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 50, // space for footer bar
    },
    footerLabel: {
        color: 'white',
        fontSize: 14,
    },
    buyBtn: {
        height: 44,
        borderRadius: 22,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        position: 'relative',
    },
    buyBtnText: {
        color: '#BE185D',
        fontWeight: 'bold',
        zIndex: 1,
    },
});

export default VIPPage;
