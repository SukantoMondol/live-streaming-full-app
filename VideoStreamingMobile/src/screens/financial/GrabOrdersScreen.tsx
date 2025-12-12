import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

interface GrabOrdersScreenProps {
    navigation: any;
}

const GrabOrdersScreen: React.FC<GrabOrdersScreenProps> = ({ navigation }) => {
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
                <Text style={styles.headerTitle}>Grab Orders</Text>
                <View style={styles.headerIcon}>
                    <Ionicons name="wifi" size={24} color="black" />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Main Content Card */}
                <View style={styles.card}>
                    {/* Income Details Section */}
                    <View style={styles.section}>
                        <View style={styles.row}>
                            <Text style={styles.labelBold}>Total income</Text>
                            <Text style={styles.valueGray}>{balance.coins.toLocaleString()}</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Order income:</Text>
                            <Text style={styles.valueGray}>97,000</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Reward:</Text>
                            <Text style={styles.valueGray}>3000</Text>
                        </View>
                    </View>

                    {/* Divider Line */}
                    <View style={styles.divider} />

                    {/* Order Details Section */}
                    <View style={styles.section}>
                        <View style={styles.row}>
                            <Text style={styles.labelBold}>Order:</Text>
                            <Text style={styles.valueGray}>100,000</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Amount of payment:</Text>
                            <Text style={styles.valueGray}>$ 10</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Payment channels:</Text>
                            <Text style={styles.valueGray}>Localpayment</Text>
                        </View>
                    </View>
                </View>

                {/* Grab Button */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.grabButtonWrapper}
                        onPress={() => navigation.navigate('MyOrders')}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={['#FF6B9D', '#87CEEB']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.grabButton}
                        >
                            <Text style={styles.grabButtonText}>Grab</Text>
                        </LinearGradient>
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
    headerIcon: {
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
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        marginBottom: 32,
    },
    section: {
        gap: 12,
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
    valueGray: {
        fontSize: 14,
        color: '#4B5563', // gray-600
    },
    divider: {
        height: 1,
        backgroundColor: '#D1D5DB', // gray-300
        marginVertical: 24,
    },
    buttonContainer: {
        alignItems: 'center',
    },
    grabButtonWrapper: {
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
    },
    grabButton: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    grabButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    }
});

export default GrabOrdersScreen;
