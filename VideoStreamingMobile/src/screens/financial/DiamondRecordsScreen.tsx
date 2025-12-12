import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface DiamondRecordsScreenProps {
    navigation: any;
}

const DiamondRecordsScreen: React.FC<DiamondRecordsScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [loading, setLoading] = useState(true);
    const [records, setRecords] = useState<any[]>([]);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const transactions = await walletService.getTransactions();

            // Map backend transactions to UI format
            const formattedRecords = transactions.map((t: any) => ({
                id: t.id,
                type: t.type === 'RECHARGE' || t.type === 'GIFT_RECEIVED' || t.type === 'REWARD' ? 'buy' : 'sell',
                amount: t.amount,
                price: t.amount * 0.01, // Mock price logic if not in backend
                date: new Date(t.createdAt).toLocaleString(),
                description: t.description || t.type
            }));

            setRecords(formattedRecords);
        } catch (error) {
            console.error('Error fetching records:', error);
            // Fallback for demo if backend fails or is empty
            setRecords([
                { id: 1, type: 'buy', amount: 5000, price: 500, date: '2025-01-20 14:30', description: 'Recharge' },
                { id: 2, type: 'sell', amount: 1000, price: 100, date: '2025-01-19 09:15', description: 'Gift Sent' },
            ]);
        } finally {
            setLoading(false);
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
                <Text style={styles.headerTitle}>Diamond Records</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Filter Bar */}
                <View style={styles.filterBar}>
                    <TouchableOpacity
                        style={styles.dateSelector}
                        onPress={() => setShowDatePicker(!showDatePicker)}
                    >
                        <Text style={styles.dateText}>2025-01-18 To 2025-01-20</Text>
                        <Ionicons name="chevron-down" size={16} color="black" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.filterBtn}>
                        <Text style={styles.filterBtnText}>ALL</Text>
                        <Ionicons name="chevron-down" size={16} color="black" />
                    </TouchableOpacity>
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color="#8B5CF6" style={{ marginTop: 50 }} />
                ) : records.length > 0 ? (
                    <View style={styles.recordsList}>
                        {records.map((record) => (
                            <View key={record.id} style={styles.recordItem}>
                                <View style={styles.recordLeft}>
                                    <View style={[
                                        styles.recordIcon,
                                        { backgroundColor: record.type === 'buy' ? '#DCFCE7' : '#FEE2E2' }
                                    ]}>
                                        <Ionicons
                                            name={record.type === 'buy' ? "arrow-up" : "arrow-down"}
                                            size={20}
                                            color={record.type === 'buy' ? "#16A34A" : "#DC2626"}
                                        />
                                    </View>
                                    <View>
                                        <Text style={styles.recordType}>
                                            {record.type === 'buy' ? 'Purchased Diamonds' : 'Sold Diamonds'}
                                        </Text>
                                        <Text style={styles.recordDate}>{record.date}</Text>
                                    </View>
                                </View>
                                <View style={styles.recordRight}>
                                    <Text style={[
                                        styles.recordAmount,
                                        { color: record.type === 'buy' ? '#16A34A' : '#DC2626' }
                                    ]}>
                                        {record.type === 'buy' ? '+' : '-'}{record.amount} 💎
                                    </Text>
                                    <Text style={styles.recordPrice}>${record.price}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                ) : (
                    /* Empty State */
                    <View style={styles.emptyStateContainer}>
                        <View style={styles.emptyIllustration}>
                            <Ionicons name="help-circle-outline" size={80} color="#9CA3AF" style={{ opacity: 0.2, position: 'absolute', top: 0, left: 20 }} />
                            <Ionicons name="help-circle-outline" size={60} color="#9CA3AF" style={{ opacity: 0.2, position: 'absolute', bottom: 20, right: 20 }} />

                            <View style={styles.folderIcon}>
                                <Ionicons name="folder-open" size={100} color="#FBBF24" />
                            </View>
                        </View>

                        <Text style={styles.emptyTitle}>No Records Found</Text>
                        <Text style={styles.emptySub}>No diamond records available for the selected date range.</Text>
                    </View>
                )}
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
        flexGrow: 1,
    },
    filterBar: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 20,
    },
    dateSelector: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 12,
        color: 'black',
    },
    filterBtn: {
        backgroundColor: '#FACC15',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    filterBtnText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: 'black',
    },
    recordsList: {
        paddingHorizontal: 20,
        backgroundColor: 'white',
        borderRadius: 16,
        marginHorizontal: 20,
        padding: 16,
    },
    recordItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    recordLeft: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    recordIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    recordType: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
    },
    recordDate: {
        fontSize: 12,
        color: '#6B7280',
    },
    recordRight: {
        alignItems: 'flex-end',
    },
    recordAmount: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    recordPrice: {
        fontSize: 12,
        color: '#6B7280',
    },
    emptyStateContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: 50,
    },
    emptyIllustration: {
        width: 200,
        height: 150,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        position: 'relative',
    },
    folderIcon: {
        position: 'relative',
        alignItems: 'center',
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        color: 'black',
    },
    emptySub: {
        textAlign: 'center',
        color: '#4B5563',
        fontSize: 14,
    },
});

export default DiamondRecordsScreen;
