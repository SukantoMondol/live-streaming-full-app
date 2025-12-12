import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';
import walletService, { WalletTransaction } from '../../services/wallet.service';
import authService from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface WalletPageProps {
    navigation: any;
}

const WalletPage: React.FC<WalletPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
    const [diamonds, setDiamonds] = useState(0);
    const [coins, setCoins] = useState(0);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadWalletData();
    }, []);

    const loadWalletData = async () => {
        try {
            setLoading(true);
            const user = await authService.getCurrentUser();
            if (user) {
                // Fetch transactions
                const txData = await walletService.getTransactions();
                setTransactions(txData);

                // Fetch balance
                const balance = await walletService.getBalance(user.id);
                setDiamonds(balance.diamonds);
                setCoins(balance.coins);
            }
        } catch (error) {
            console.error('Failed to load wallet data:', error);
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadWalletData();
        setRefreshing(false);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getTransactionIcon = (type: string) => {
        switch (type) {
            case 'RECHARGE':
                return 'add';
            case 'GIFT_SENT':
            case 'WITHDRAW':
                return 'remove';
            case 'GIFT_RECEIVED':
            case 'REWARD':
                return 'add';
            default:
                return 'swap-horizontal';
        }
    };

    const isPositiveTransaction = (type: string) => {
        return ['RECHARGE', 'GIFT_RECEIVED', 'REWARD'].includes(type);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#D4F4DD', '#E8D5FF']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Wallet</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView
                contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {loading ? (
                    <View style={{ padding: 40, alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#8B5CF6" />
                        <Text style={{ marginTop: 10, color: '#6B7280' }}>Loading wallet...</Text>
                    </View>
                ) : (
                    <>
                        {/* Balance Cards Row */}
                        <View style={styles.balanceRow}>
                            {/* Diamond Card */}
                            <View style={styles.balanceCard}>
                                <View style={styles.balanceHeader}>
                                    <View style={[styles.iconCircle, { backgroundColor: '#BFDBFE' }]}>
                                        <Text style={{ fontSize: 20 }}>💎</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.currencyLabel}>Diamonds</Text>
                                        <Text style={styles.currencyAmount} numberOfLines={1} adjustsFontSizeToFit>{diamonds.toLocaleString()}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => navigation.navigate('Recharge')}
                                >
                                    <Text style={styles.actionButtonText}>Recharge</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Coins Card */}
                            <View style={styles.balanceCard}>
                                <View style={styles.balanceHeader}>
                                    <View style={[styles.iconCircle, { backgroundColor: '#FEF08A' }]}>
                                        <Text style={{ fontSize: 20 }}>🪙</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.currencyLabel}>Coins</Text>
                                        <Text style={styles.currencyAmount} numberOfLines={1} adjustsFontSizeToFit>{coins.toLocaleString()}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={[styles.actionButton, { backgroundColor: '#EAB308' }]}
                                    onPress={() => navigation.navigate('Recharge')}
                                >
                                    <Text style={styles.actionButtonText}>Withdraw</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Transaction History */}
                        <View style={styles.historyCard}>
                            <Text style={styles.historyTitle}>Transaction History</Text>

                            {transactions.length === 0 ? (
                                <Text style={{ textAlign: 'center', color: '#6B7280', paddingVertical: 20 }}>
                                    No transactions yet
                                </Text>
                            ) : (
                                transactions.map((tx, index) => {
                                    const isPositive = isPositiveTransaction(tx.type);
                                    return (
                                        <View key={tx.id} style={[styles.txItem, index !== transactions.length - 1 && styles.txBorder]}>
                                            <View style={styles.txLeft}>
                                                <View style={[styles.txIcon, { backgroundColor: isPositive ? '#DCFCE7' : '#FEE2E2' }]}>
                                                    <Ionicons
                                                        name={getTransactionIcon(tx.type)}
                                                        size={16}
                                                        color={isPositive ? "#16A34A" : "#EF4444"}
                                                    />
                                                </View>
                                                <View>
                                                    <Text style={styles.txType}>{tx.type.replace('_', ' ')}</Text>
                                                    <Text style={styles.txDate}>{formatDate(tx.createdAt)}</Text>
                                                </View>
                                            </View>
                                            <Text style={[styles.txAmount, { color: isPositive ? "#16A34A" : "#EF4444" }]}>
                                                {isPositive ? '+' : '-'}{tx.amount} {tx.currency === 'DIAMOND' ? '💎' : '🪙'}
                                            </Text>
                                        </View>
                                    );
                                })
                            )}
                        </View>
                    </>
                )}

            </ScrollView>

            <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
                <FooterBar />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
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
    balanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 24,
    },
    balanceCard: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    balanceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    currencyLabel: {
        fontSize: 10,
        color: '#6B7280',
    },
    currencyAmount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black',
    },
    actionButton: {
        backgroundColor: '#3B82F6',
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
    },
    actionButtonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    historyCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    historyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 16,
    },
    txItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    txBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    txLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    txIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    txType: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
    },
    txDate: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    txAmount: {
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default WalletPage;
