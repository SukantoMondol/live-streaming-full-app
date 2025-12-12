import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming, runOnJS } from 'react-native-reanimated';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface CoinGrabScreenProps {
    navigation: any;
}

const CoinGrabScreen: React.FC<CoinGrabScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [grabbed, setGrabbed] = useState(false);
    const [balance, setBalance] = useState({ diamonds: 0, coins: 0 });
    const scale = useSharedValue(1);
    const rotate = useSharedValue(0);
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(0);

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

    const handleGrab = async () => {
        if (grabbed) return;
        setGrabbed(true);

        // Animation sequence
        scale.value = withSequence(withSpring(1.5), withSpring(1));
        rotate.value = withTiming(360, { duration: 500 }, () => {
            rotate.value = 0;
        });

        opacity.value = withSequence(withTiming(1, { duration: 200 }), withTiming(0, { duration: 1000 }));
        translateY.value = withSequence(withTiming(-50, { duration: 500 }), withTiming(0, { duration: 0 }));

        // Simulate API call for grab (since no endpoint exists yet)
        // Call real API
        try {
            const result = await walletService.grabCoins();
            setGrabbed(false);
            if (result.success) {
                Alert.alert('Success', result.message);
                fetchBalance(); // Refresh balance
            }
        } catch (error) {
            console.error(error);
            setGrabbed(false);
            Alert.alert('Error', 'Failed to grab coins');
        }
    };

    const animatedCoinStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }]
        };
    });

    const animatedTextStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ translateY: translateY.value }]
        };
    });

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#D4F4DD', '#E8D5FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Coin Grab</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Current Balance */}
                <View style={styles.balanceContainer}>
                    <Text style={styles.balanceLabel}>Current Balance</Text>
                    <View style={styles.balanceRow}>
                        <Text style={styles.balanceValue}>{balance.coins.toLocaleString()}</Text>
                        <Text style={styles.coinSymbol}>🪙</Text>
                    </View>
                </View>

                {/* Coin Display */}
                <View style={styles.coinCard}>
                    <View style={styles.coinContainer}>
                        <Animated.Text style={[styles.bigCoin, animatedCoinStyle]}>🪙</Animated.Text>

                        <Animated.View style={[styles.popTextContainer, animatedTextStyle]}>
                            <Text style={styles.popText}>+50 Coins!</Text>
                        </Animated.View>
                    </View>
                    <Text style={styles.tapText}>Tap to grab coins!</Text>
                    <TouchableOpacity onPress={handleGrab} style={styles.grabBtn}>
                        <Text style={styles.grabBtnText}>{grabbed ? 'Grabbing...' : 'Grab Coins'}</Text>
                    </TouchableOpacity>
                </View>

                {/* Daily Rewards */}
                <View style={styles.rewardsCard}>
                    <Text style={styles.sectionTitle}>Daily Rewards</Text>
                    <View style={styles.daysGrid}>
                        {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                            <View
                                key={day}
                                style={[
                                    styles.dayItem,
                                    day <= 3 ? styles.dayActive : styles.dayInactive
                                ]}
                            >
                                <Text style={styles.dayLabel}>Day {day}</Text>
                                <Text style={styles.dayIcon}>🪙</Text>
                                <Text style={styles.dayValue}>{day * 10}</Text>
                                {day <= 3 && <Text style={styles.checkMark}>✓</Text>}
                            </View>
                        ))}
                    </View>
                </View>

                {/* Grab History */}
                <View style={styles.historyCard}>
                    <Text style={styles.sectionTitle}>Grab History</Text>
                    <View style={styles.historyList}>
                        <View style={styles.historyItem}>
                            <View style={styles.historyLeft}>
                                <Text style={styles.historyIcon}>🪙</Text>
                                <View>
                                    <Text style={styles.historyType}>Coin Grab</Text>
                                    <Text style={styles.historyDate}>2024-01-15 10:30</Text>
                                </View>
                            </View>
                            <Text style={styles.historyAmount}>+50</Text>
                        </View>
                        <View style={styles.historyItem}>
                            <View style={styles.historyLeft}>
                                <Text style={styles.historyIcon}>🪙</Text>
                                <View>
                                    <Text style={styles.historyType}>Coin Grab</Text>
                                    <Text style={styles.historyDate}>2024-01-14 15:20</Text>
                                </View>
                            </View>
                            <Text style={styles.historyAmount}>+50</Text>
                        </View>
                        <View style={[styles.historyItem, { borderBottomWidth: 0 }]}>
                            <View style={styles.historyLeft}>
                                <Text style={styles.historyIcon}>🪙</Text>
                                <View>
                                    <Text style={styles.historyType}>Daily Reward</Text>
                                    <Text style={styles.historyDate}>2024-01-13 09:00</Text>
                                </View>
                            </View>
                            <Text style={styles.historyAmount}>+30</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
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
        paddingHorizontal: 20,
        paddingBottom: 15,
    },
    backButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    balanceContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    balanceLabel: {
        fontSize: 14,
        color: '#4B5563',
    },
    balanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    balanceValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'black',
    },
    coinSymbol: {
        fontSize: 24,
    },
    coinCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 32,
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    coinContainer: {
        position: 'relative',
        marginBottom: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bigCoin: {
        fontSize: 80,
    },
    popTextContainer: {
        position: 'absolute',
        width: 200,
        alignItems: 'center',
    },
    popText: {
        color: '#22C55E',
        fontSize: 24,
        fontWeight: 'bold',
    },
    tapText: {
        color: '#4B5563',
        fontSize: 14,
        marginBottom: 16,
    },
    grabBtn: {
        backgroundColor: '#EAB308',
        paddingVertical: 16,
        width: '100%',
        borderRadius: 12,
        alignItems: 'center',
    },
    grabBtnText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    rewardsCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 16,
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'space-between',
    },
    dayItem: {
        width: (width - 40 - 48 - 48) / 7 + 10, // Approximate fitting
        padding: 8,
        borderRadius: 8,
        alignItems: 'center',
    },
    dayActive: {
        backgroundColor: '#DCFCE7',
    },
    dayInactive: {
        backgroundColor: '#F3F4F6',
    },
    dayLabel: {
        fontSize: 10,
        color: '#4B5563',
        marginBottom: 4,
    },
    dayIcon: {
        fontSize: 16,
        marginBottom: 4,
    },
    dayValue: {
        fontSize: 10,
        fontWeight: 'bold',
        color: 'black',
    },
    checkMark: {
        fontSize: 10,
        color: '#16A34A',
        fontWeight: 'bold',
        marginTop: 2,
    },
    historyCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    historyList: {},
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    historyLeft: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    historyIcon: {
        fontSize: 24,
    },
    historyType: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
    },
    historyDate: {
        fontSize: 12,
        color: '#6B7280',
    },
    historyAmount: {
        color: '#16A34A',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default CoinGrabScreen;
