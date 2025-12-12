import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

interface DiamondTradingScreenProps {
    navigation: any;
}

const DiamondTradingScreen: React.FC<DiamondTradingScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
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

    const handleSell = () => {
        Alert.alert('Coming Soon', 'Diamond selling will be available soon!');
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
                <Text style={styles.headerTitle}>Diamond Trading</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Balance Card */}
                <View style={styles.card}>
                    <View style={styles.balanceRow}>
                        <View>
                            <Text style={styles.balanceLabel}>Available Diamonds</Text>
                            <Text style={styles.balanceValue}>{balance.diamonds.toLocaleString()} 💎</Text>
                        </View>
                        <View style={styles.bigIconCircle}>
                            <Text style={{ fontSize: 32 }}>💎</Text>
                        </View>
                    </View>
                </View>

                {/* Trading Options */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Trading Options</Text>

                    {/* Sell Option */}
                    <View style={styles.optionRow}>
                        <View style={styles.optionLeft}>
                            <Text style={{ fontSize: 24 }}>💎</Text>
                            <View>
                                <Text style={styles.optionTitle}>Sell Diamonds</Text>
                                <Text style={styles.optionSubtitle}>Rate: 1 💎 = $0.10</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#3B82F6' }]} onPress={handleSell}>
                            <Text style={styles.actionBtnText}>Sell</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Buy Option */}
                    <View style={styles.optionRow}>
                        <View style={styles.optionLeft}>
                            <Text style={{ fontSize: 24 }}>💰</Text>
                            <View>
                                <Text style={styles.optionTitle}>Buy Diamonds</Text>
                                <Text style={styles.optionSubtitle}>Rate: $1.00 = 10 💎</Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={[styles.actionBtn, { backgroundColor: '#22C55E' }]}
                            onPress={() => navigation.navigate('OfflineTopUp')} // Navigation example
                        >
                            <Text style={styles.actionBtnText}>Buy</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Trading History */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Trading History</Text>

                    {/* Item 1 */}
                    <View style={styles.historyItem}>
                        <View style={styles.historyLeft}>
                            <View style={[styles.historyIcon, { backgroundColor: '#FEE2E2' }]}>
                                <Ionicons name="arrow-down" size={20} color="#DC2626" />
                            </View>
                            <View>
                                <Text style={styles.historyName}>Sold Diamonds</Text>
                                <Text style={styles.historyDate}>2024-01-15 10:30</Text>
                            </View>
                        </View>
                        <View style={styles.historyRight}>
                            <Text style={[styles.historyAmount, { color: '#DC2626' }]}>-1,000 💎</Text>
                            <Text style={styles.historyPrice}>$100.00</Text>
                        </View>
                    </View>

                    {/* Item 2 */}
                    <View style={styles.historyItem}>
                        <View style={styles.historyLeft}>
                            <View style={[styles.historyIcon, { backgroundColor: '#DCFCE7' }]}>
                                <Ionicons name="arrow-up" size={20} color="#16A34A" />
                            </View>
                            <View>
                                <Text style={styles.historyName}>Bought Diamonds</Text>
                                <Text style={styles.historyDate}>2024-01-14 15:20</Text>
                            </View>
                        </View>
                        <View style={styles.historyRight}>
                            <Text style={[styles.historyAmount, { color: '#16A34A' }]}>+5,000 💎</Text>
                            <Text style={styles.historyPrice}>$500.00</Text>
                        </View>
                    </View>

                    {/* Item 3 */}
                    <View style={[styles.historyItem, { borderBottomWidth: 0 }]}>
                        <View style={styles.historyLeft}>
                            <View style={[styles.historyIcon, { backgroundColor: '#FEE2E2' }]}>
                                <Ionicons name="arrow-down" size={20} color="#DC2626" />
                            </View>
                            <View>
                                <Text style={styles.historyName}>Sold Diamonds</Text>
                                <Text style={styles.historyDate}>2024-01-13 09:15</Text>
                            </View>
                        </View>
                        <View style={styles.historyRight}>
                            <Text style={[styles.historyAmount, { color: '#DC2626' }]}>-500 💎</Text>
                            <Text style={styles.historyPrice}>$50.00</Text>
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
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    balanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceLabel: {
        fontSize: 14,
        color: '#4B5563',
        marginBottom: 4,
    },
    balanceValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black',
    },
    bigIconCircle: {
        width: 64,
        height: 64,
        backgroundColor: '#DBEAFE',
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 16,
    },
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        marginBottom: 12,
    },
    optionLeft: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    optionTitle: {
        fontWeight: '600',
        fontSize: 14,
        color: 'black',
    },
    optionSubtitle: {
        fontSize: 12,
        color: '#6B7280',
    },
    actionBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    actionBtnText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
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
        alignItems: 'center',
        gap: 12,
    },
    historyIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    historyName: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
    },
    historyDate: {
        fontSize: 12,
        color: '#6B7280',
    },
    historyRight: {
        alignItems: 'flex-end',
    },
    historyAmount: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    historyPrice: {
        fontSize: 12,
        color: '#6B7280',
    },
});

export default DiamondTradingScreen;
