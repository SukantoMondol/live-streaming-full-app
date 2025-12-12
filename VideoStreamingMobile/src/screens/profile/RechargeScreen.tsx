import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import walletService from '../../services/wallet.service';
import authService from '../../services/auth.service';

const RechargeScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [currentBalance, setCurrentBalance] = useState(0);

    useEffect(() => {
        loadBalance();
    }, []);

    const loadBalance = async () => {
        try {
            const user = await authService.getCurrentUser();
            if (user) {
                setCurrentBalance(user.diamonds || 0);
            }
        } catch (error) {
            console.error('Failed to load balance:', error);
        }
    };

    const rechargeAmounts = [
        { diamonds: 100, price: '$0.99', popular: false },
        { diamonds: 500, price: '$4.99', popular: false },
        { diamonds: 1000, price: '$9.99', popular: true },
        { diamonds: 2000, price: '$19.99', popular: false },
        { diamonds: 5000, price: '$49.99', popular: false },
        { diamonds: 10000, price: '$99.99', popular: false },
    ];

    const handleRecharge = async () => {
        if (!selectedAmount) {
            Alert.alert('Error', 'Please select a recharge amount');
            return;
        }

        setLoading(true);
        try {
            const user = await authService.getCurrentUser();
            if (!user) {
                Alert.alert('Error', 'Please login first');
                navigation.navigate('MoreLogin');
                return;
            }

            await walletService.rechargeDiamonds(user.id, selectedAmount, 'credit_card');

            Alert.alert(
                'Success!',
                `Successfully recharged ${selectedAmount} diamonds!`,
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            loadBalance();
                            navigation.goBack();
                        },
                    },
                ]
            );
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.message || 'Recharge failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={['#F5E8FF', '#E8F8F0']}
            style={styles.container}
        >
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>Recharge Diamonds</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Current Balance */}
                <View style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Current Balance</Text>
                    <View style={styles.balanceRow}>
                        <Text style={styles.balanceIcon}>💎</Text>
                        <Text style={styles.balanceAmount}>{currentBalance.toLocaleString()}</Text>
                    </View>
                </View>

                {/* Recharge Options */}
                <Text style={styles.sectionTitle}>Select Amount</Text>
                <View style={styles.optionsGrid}>
                    {rechargeAmounts.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.optionCard,
                                selectedAmount === option.diamonds && styles.optionCardSelected,
                                option.popular && styles.optionCardPopular,
                            ]}
                            onPress={() => setSelectedAmount(option.diamonds)}
                        >
                            {option.popular && (
                                <View style={styles.popularBadge}>
                                    <Text style={styles.popularText}>POPULAR</Text>
                                </View>
                            )}
                            <Text style={styles.optionDiamonds}>💎 {option.diamonds}</Text>
                            <Text style={styles.optionPrice}>{option.price}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Payment Methods */}
                <Text style={styles.sectionTitle}>Payment Method</Text>
                <View style={styles.paymentMethods}>
                    <TouchableOpacity style={styles.paymentMethod}>
                        <Ionicons name="card" size={24} color="#7C3AED" />
                        <Text style={styles.paymentText}>Credit Card</Text>
                        <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
                    </TouchableOpacity>
                </View>

                {/* Recharge Button */}
                <TouchableOpacity
                    style={[styles.rechargeButton, !selectedAmount && styles.rechargeButtonDisabled]}
                    onPress={handleRecharge}
                    disabled={loading || !selectedAmount}
                >
                    <LinearGradient
                        colors={selectedAmount ? ['#8B5CF6', '#7C3AED'] : ['#D1D5DB', '#9CA3AF']}
                        style={styles.rechargeGradient}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text style={styles.rechargeText}>
                                Recharge {selectedAmount ? `${selectedAmount} Diamonds` : 'Now'}
                            </Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                {/* Info */}
                <Text style={styles.infoText}>
                    💡 Diamonds can be used to send gifts and unlock premium features
                </Text>
            </ScrollView>
        </LinearGradient>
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
        paddingHorizontal: 16,
        paddingBottom: 16,
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    backButton: {
        padding: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    balanceCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    balanceLabel: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 8,
    },
    balanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    balanceIcon: {
        fontSize: 32,
        marginRight: 8,
    },
    balanceAmount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#000',
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24,
    },
    optionCard: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        position: 'relative',
    },
    optionCardSelected: {
        borderColor: '#8B5CF6',
        backgroundColor: '#F3E8FF',
    },
    optionCardPopular: {
        borderColor: '#FACC15',
    },
    popularBadge: {
        position: 'absolute',
        top: -8,
        backgroundColor: '#FACC15',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    popularText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#000',
    },
    optionDiamonds: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    optionPrice: {
        fontSize: 14,
        color: '#6B7280',
    },
    paymentMethods: {
        marginBottom: 24,
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        gap: 12,
    },
    paymentText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
    },
    rechargeButton: {
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
    },
    rechargeButtonDisabled: {
        opacity: 0.6,
    },
    rechargeGradient: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    rechargeText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    infoText: {
        textAlign: 'center',
        color: '#6B7280',
        fontSize: 12,
    },
});

export default RechargeScreen;
