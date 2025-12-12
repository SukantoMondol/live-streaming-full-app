import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

interface MyOrdersScreenProps {
    navigation: any;
}

const MyOrdersScreen: React.FC<MyOrdersScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [balance, setBalance] = useState({ diamonds: 0, coins: 0 });

    // Timer state
    const [timeLeft, setTimeLeft] = useState({
        hours: 1,
        minutes: 48,
        seconds: 17
    });

    useEffect(() => {
        fetchBalance();
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
                } else {
                    clearInterval(timer);
                    return { hours: 0, minutes: 0, seconds: 0 };
                }
            });
        }, 1000);

        return () => clearInterval(timer);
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

    const formatTime = (num: number) => num.toString().padStart(2, '0');

    const copyToClipboard = async (text: string) => {
        await Clipboard.setStringAsync(text);
        Alert.alert('Copied', 'Text copied to clipboard!');
    };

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
                <Text style={styles.headerTitle}>My Orders</Text>
                <View style={styles.headerDotContainer}>
                    <View style={styles.headerDot} />
                    <View style={styles.headerDot} />
                    <View style={styles.headerDot} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Top Card - Total Coin Income */}
                <LinearGradient
                    colors={['#E8D5FF', '#F0D5FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.topCard}
                >
                    <Text style={styles.topCardTitle}>Total Coin income</Text>

                    <View style={styles.coinRow}>
                        <Ionicons name="logo-bitcoin" size={20} color="#FFD700" />
                        <Text style={styles.coinValue}>{balance.coins.toLocaleString()}</Text>
                    </View>

                    <View style={styles.rewardRow}>
                        <Text style={styles.rewardLabel}>Rewards</Text>
                        <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                        <Text style={styles.rewardValue}>3000</Text>
                    </View>

                    {/* Decorative Large Coin */}
                    <View style={styles.decorativeCoin}>
                        <Ionicons name="logo-bitcoin" size={80} color="#FFD700" style={{ opacity: 0.3 }} />
                    </View>
                </LinearGradient>

                {/* Middle Card - Income & Orders */}
                <LinearGradient
                    colors={['#FFF8DC', '#FFF5E0']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.middleCard}
                >
                    {/* Income Details */}
                    <View style={styles.section}>
                        <View style={styles.row}>
                            <Text style={styles.labelBold}>Total income</Text>
                            <View style={styles.iconValueRow}>
                                <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                                <Text style={styles.valueText}>{balance.coins.toLocaleString()}</Text>
                            </View>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Order income:</Text>
                            <View style={styles.iconValueRow}>
                                <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                                <Text style={styles.valueText}>97,000</Text>
                            </View>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Reward:</Text>
                            <View style={styles.iconValueRow}>
                                <Ionicons name="logo-bitcoin" size={16} color="#FFD700" />
                                <Text style={styles.valueText}>3000</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    {/* Detailed Orders */}
                    <View style={styles.section}>
                        {/* Order Number */}
                        <View style={styles.row}>
                            <Text style={styles.label}>Order Number:</Text>
                            <View style={styles.copyRow}>
                                <Text style={styles.valueText}>0002563145856625</Text>
                                <TouchableOpacity onPress={() => copyToClipboard('0002563145856625')} style={styles.copyIcon}>
                                    <Ionicons name="copy-outline" size={12} color="black" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Region */}
                        <View style={styles.row}>
                            <Text style={styles.labelBold}>Order Region:</Text>
                            <View style={styles.regionRow}>
                                <View style={styles.flagIcon}>
                                    <Ionicons name="flag-outline" size={14} color="black" />
                                </View>
                                <Text style={styles.valueText}>USA</Text>
                            </View>
                        </View>

                        {/* Payment Amount */}
                        <View style={styles.row}>
                            <Text style={styles.label}>Amount of payment:</Text>
                            <Text style={styles.valueText}>$ 10</Text>
                        </View>

                        {/* Channel */}
                        <View style={styles.row}>
                            <Text style={styles.label}>Payment channels:</Text>
                            <Text style={styles.valueGray}>Localpayment</Text>
                        </View>

                        {/* Account */}
                        <View style={styles.row}>
                            <Text style={styles.label}>Account:</Text>
                            <View style={styles.copyRow}>
                                <Text style={styles.valueText}>000256625</Text>
                                <TouchableOpacity onPress={() => copyToClipboard('000256625')} style={styles.copyIcon}>
                                    <Ionicons name="copy-outline" size={12} color="black" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Recipient */}
                        <View style={styles.row}>
                            <Text style={styles.label}>Recipient Name:</Text>
                            <View style={styles.copyRow}>
                                <Text style={styles.valueText}>Reya</Text>
                                <TouchableOpacity onPress={() => copyToClipboard('Reya')} style={styles.copyIcon}>
                                    <Ionicons name="copy-outline" size={12} color="black" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </LinearGradient>

                {/* Bottom Card - Timer & Instructions */}
                <LinearGradient
                    colors={['#E8D5FF', '#87CEEB']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.timerCard}
                >
                    <View style={styles.timerRow}>
                        {/* Timer */}
                        <View style={styles.timerContainer}>
                            <View style={styles.timerIconWrapper}>
                                <Ionicons name="stopwatch-outline" size={48} color="white" />
                                <View style={styles.alertBadge}>
                                    <Text style={styles.alertText}>!</Text>
                                </View>
                            </View>
                            <Text style={styles.remainLabel}>Remain</Text>
                            <Text style={styles.timerValue}>
                                {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                            </Text>
                        </View>

                        {/* Instructions */}
                        <View style={styles.instructionBox}>
                            <Text style={styles.instructionText}>
                                Please pay immediately and upload the receipt. If you exceed the time limit, the payment qualification of the order will be cancelled.
                            </Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.unableBtn}>
                        <Text style={styles.unableBtnText}>Unable to pay</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.paidBtn}>
                        <Text style={styles.paidBtnText}>Already paid</Text>
                    </TouchableOpacity>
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
    headerDotContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    headerDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: 'black',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    topCard: {
        borderRadius: 16,
        padding: 24,
        marginBottom: 16,
        position: 'relative',
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    topCardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 16,
    },
    coinRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    coinValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black',
    },
    rewardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    rewardLabel: {
        fontSize: 14,
        color: 'black',
    },
    rewardValue: {
        fontSize: 14,
        color: 'black',
    },
    decorativeCoin: {
        position: 'absolute',
        right: -10,
        top: -10,
    },
    middleCard: {
        borderRadius: 16,
        padding: 24,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    section: {
        gap: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#D1D5DB',
        marginVertical: 24,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    labelBold: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black',
    },
    label: {
        fontSize: 14,
        color: 'black',
    },
    iconValueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    valueText: {
        fontSize: 14,
        color: 'black',
    },
    valueGray: {
        fontSize: 14,
        color: '#4B5563',
    },
    copyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    copyIcon: {
        width: 20,
        height: 20,
        backgroundColor: '#E5E7EB',
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    regionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    flagIcon: {
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 4,
        paddingHorizontal: 4,
        paddingVertical: 2,
    },
    timerCard: {
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    timerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    timerContainer: {
        alignItems: 'flex-start',
    },
    timerIconWrapper: {
        marginBottom: 12,
        position: 'relative',
    },
    alertBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#EF4444',
        width: 16,
        height: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    alertText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    remainLabel: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    timerValue: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    instructionBox: {
        flex: 1,
        marginLeft: 24,
        padding: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#87CEEB',
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    instructionText: {
        color: 'black', // The web version had black text on the gradient background, slightly risky for contrast but replicating original
        fontSize: 14,
        lineHeight: 20,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    unableBtn: {
        flex: 1,
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: '#87CEEB',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    unableBtnText: {
        color: 'black',
        fontWeight: '600',
        fontSize: 16,
    },
    paidBtn: {
        flex: 1,
        backgroundColor: '#87CEEB',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        // border width not specified in web for this one, filled style
    },
    paidBtnText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 16,
    },
});

export default MyOrdersScreen;
