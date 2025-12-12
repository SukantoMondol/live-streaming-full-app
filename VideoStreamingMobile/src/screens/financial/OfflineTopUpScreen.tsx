import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface OfflineTopUpScreenProps {
    navigation: any;
}

import { Alert } from 'react-native';
import walletService from '../../services/wallet.service';
import authService from '../../services/auth.service';

// ... existing imports ...

const OfflineTopUpScreen: React.FC<OfflineTopUpScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [diamondBalance, setDiamondBalance] = useState(0);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadBalance();
    }, []);

    const loadBalance = async () => {
        try {
            const user = await authService.getCurrentUser();
            if (user) {
                const balance = await walletService.getBalance(user.id);
                setDiamondBalance(balance.diamonds);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleTopUp = async (pkg: any) => {
        try {
            setLoading(true);
            const user = await authService.getCurrentUser();
            if (!user) {
                Alert.alert('Error', 'Please login first');
                return;
            }

            // Using pure number for amount by stripping commas
            const amount = parseInt(pkg.newAmount.replace(/,/g, ''));

            await walletService.rechargeDiamonds(user.id, amount, 'OFFLINE_AGENT');
            Alert.alert('Success', 'Top-up request submitted successfully! Your balance will update shortly.');
            loadBalance();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to process top-up');
        } finally {
            setLoading(false);
        }
    };

    const countries = [
        'United States', 'Canada', 'United Kingdom', 'Australia',
        'Germany', 'France', 'Japan', 'South Korea',
        'Philippines', 'India', 'Brazil', 'Mexico'
    ];

    const topUpPackages = [
        { id: 1, newAmount: '6,325', originalAmount: '5,500', bonus: '+15%', price: '$ 0.99' },
        { id: 2, newAmount: '66,000', originalAmount: '55,000', bonus: '+20%', price: '$ 9.99' },
        { id: 3, newAmount: '103,125', originalAmount: '82,500', bonus: '+25%', price: '$ 14.99' },
        { id: 4, newAmount: '213,436', originalAmount: '164,945', bonus: '+30%', price: '$ 29.99' }
    ];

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
                <Text style={styles.headerTitle}>Offline Top Up</Text>
                <TouchableOpacity onPress={() => navigation.navigate('DiamondRecords')}>
                    <Text style={styles.recordsButton}>Records</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Diamonds Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.diamondLabel}>Diamonds</Text>

                    <LinearGradient
                        colors={['#FF6B9D', '#8B5CF6']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.balanceCard}
                    >
                        {/* Decorative Icon */}
                        <View style={styles.decorativeIcon}>
                            <Ionicons name="diamond-outline" size={80} color="white" style={{ opacity: 0.2 }} />
                        </View>

                        <View style={styles.balanceInfo}>
                            <Text style={styles.balanceValue}>{diamondBalance}</Text>
                            <Text style={styles.balanceText}>Diamond Balance</Text>
                        </View>
                    </LinearGradient>
                </View>

                {/* Country Selection */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.label}>Select Country</Text>
                    <View style={styles.dropdownContainer}>
                        <TouchableOpacity
                            style={styles.dropdownButton}
                            onPress={() => setShowCountryDropdown(!showCountryDropdown)}
                        >
                            <Text style={[styles.dropdownText, !selectedCountry && { color: '#6B7280' }]}>
                                {selectedCountry || 'Please select your country'}
                            </Text>
                            <Ionicons
                                name={showCountryDropdown ? "chevron-up" : "chevron-down"}
                                size={20}
                                color="black"
                            />
                        </TouchableOpacity>

                        {/* Dropdown List */}
                        {showCountryDropdown && (
                            <View style={styles.dropdownList}>
                                {countries.map((country, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.dropdownItem,
                                            index === countries.length - 1 && { borderBottomWidth: 0 }
                                        ]}
                                        onPress={() => {
                                            setSelectedCountry(country);
                                            setShowCountryDropdown(false);
                                        }}
                                    >
                                        <Text style={styles.itemText}>{country}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                </View>

                {/* Top Up Section */}
                <View style={styles.sectionContainer}>
                    <View style={styles.topUpHeader}>
                        <View style={styles.headerIndicator}>
                            <Text style={styles.infoTitle}>Top Up</Text>
                            <View style={styles.indicatorLine} />
                        </View>
                        <Text style={styles.agentInfo}>Agent upto 40% extra</Text>
                    </View>

                    <View style={styles.packagesGrid}>
                        {topUpPackages.map((pkg) => (
                            <View key={pkg.id} style={styles.packageCard}>
                                <View style={styles.bonusBadge}>
                                    <Text style={styles.bonusText}>{pkg.bonus}</Text>
                                </View>

                                <View style={styles.packageIcon}>
                                    <Ionicons name="diamond" size={24} color="#8B5CF6" />
                                </View>

                                <View style={styles.packageAmounts}>
                                    <Text style={styles.newAmount}>{pkg.newAmount}</Text>
                                    <Text style={styles.originalAmount}>{pkg.originalAmount}</Text>
                                </View>

                                <TouchableOpacity
                                    style={[styles.buyBtn, (!selectedCountry || loading) && { backgroundColor: '#E5E7EB' }]}
                                    disabled={!selectedCountry || loading}
                                    onPress={() => handleTopUp(pkg)}
                                >
                                    <Text style={[styles.buyBtnText, (!selectedCountry || loading) && { color: '#9CA3AF' }]}>
                                        {pkg.price}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Notice Section */}
                <View style={styles.noticeSection}>
                    <Text style={styles.noticeTitle}>Offline Top Up Notice</Text>
                    <View style={styles.noticeList}>
                        <View style={styles.noticeItem}>
                            <Text style={styles.noticeIndex}>1.</Text>
                            <Text style={styles.noticeText}>Please select your country before proceeding with the top-up.</Text>
                        </View>
                        <View style={styles.noticeItem}>
                            <Text style={styles.noticeIndex}>2.</Text>
                            <Text style={styles.noticeText}>Offline top-up may take 24-48 hours to process.</Text>
                        </View>
                        <View style={styles.noticeItem}>
                            <Text style={styles.noticeIndex}>3.</Text>
                            <Text style={styles.noticeText}>Refunds are not supported after successful offline recharge.</Text>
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
    recordsButton: {
        fontSize: 14,
        color: 'black',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    sectionContainer: {
        marginBottom: 24,
    },
    diamondLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 16,
        textAlign: 'right',
    },
    balanceCard: {
        borderRadius: 16,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        height: 120,
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    decorativeIcon: {
        position: 'absolute',
        top: -20,
        left: -20,
    },
    balanceInfo: {
        alignItems: 'flex-end',
    },
    balanceValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 4,
    },
    balanceText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
        marginBottom: 8,
    },
    dropdownContainer: {
        position: 'relative',
        zIndex: 10,
    },
    dropdownButton: {
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    dropdownText: {
        fontSize: 14,
        color: 'black',
    },
    dropdownList: {
        position: 'absolute',
        top: 52,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderRadius: 12,
        maxHeight: 200,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    itemText: {
        fontSize: 14,
        color: 'black',
    },
    topUpHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    indicatorLine: {
        width: 32,
        height: 2,
        backgroundColor: 'black',
    },
    agentInfo: {
        fontSize: 12,
        color: 'black',
    },
    packagesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    packageCard: {
        width: (width - 40 - 12) / 2,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        position: 'relative',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    bonusBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#FF8C00',
        borderTopRightRadius: 16,
        borderBottomLeftRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    bonusText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    packageIcon: {
        marginBottom: 12,
        marginTop: 8,
    },
    packageAmounts: {
        alignItems: 'center',
        marginBottom: 12,
    },
    newAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 2,
    },
    originalAmount: {
        fontSize: 12,
        color: '#9CA3AF',
        textDecorationLine: 'line-through',
    },
    buyBtn: {
        width: '100%',
        backgroundColor: '#F3F4F6',
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
    },
    buyBtnText: {
        color: 'black',
        fontWeight: '600',
        fontSize: 14,
    },
    noticeSection: {
        marginTop: 20,
    },
    noticeTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 12,
    },
    noticeList: {
        gap: 12,
    },
    noticeItem: {
        flexDirection: 'row',
        gap: 8,
    },
    noticeIndex: {
        fontWeight: 'bold',
        fontSize: 14,
        color: 'black',
    },
    noticeText: {
        fontSize: 14,
        color: 'black',
        flex: 1,
        lineHeight: 20,
    },
});

export default OfflineTopUpScreen;
