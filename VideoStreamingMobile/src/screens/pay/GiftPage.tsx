import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import giftService, { Gift } from '../../services/gift.service';
import authService from '../../services/auth.service';

const GiftPage = ({ navigation, route }: any) => {
    const insets = useSafeAreaInsets();
    const [gifts, setGifts] = useState<Gift[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
    const [sending, setSending] = useState(false);

    const receiverId = route.params?.receiverId;
    const receiverName = route.params?.receiverName || 'User';

    useEffect(() => {
        loadGifts();
    }, []);

    const loadGifts = async () => {
        try {
            setLoading(true);
            const allGifts = await giftService.getAllGifts();
            setGifts(allGifts);
        } catch (error) {
            console.error('Failed to load gifts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSendGift = async () => {
        if (!selectedGift) {
            Alert.alert('Error', 'Please select a gift');
            return;
        }

        if (!receiverId) {
            Alert.alert('Error', 'No receiver specified');
            return;
        }

        setSending(true);
        try {
            const user = await authService.getCurrentUser();
            if (!user) {
                Alert.alert('Error', 'Please login first');
                navigation.navigate('MoreLogin');
                return;
            }

            await giftService.sendGift(receiverId, selectedGift.id);

            Alert.alert(
                'Success!',
                `Sent ${selectedGift.name} to ${receiverName}!`,
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to send gift');
        } finally {
            setSending(false);
        }
    };

    const getCategoryIcon = (category: string) => {
        const icons: any = {
            FLOWERS: '🌹',
            LOVE: '💖',
            LUXURY: '💎',
            FOOD: '🍰',
            TOYS: '🧸',
            DRINKS: '🍹',
        };
        return icons[category] || '🎁';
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
                <Text style={styles.title}>Send Gift</Text>
                <View style={{ width: 24 }} />
            </View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#8B5CF6" />
                    <Text style={{ marginTop: 10, color: '#666' }}>Loading gifts...</Text>
                </View>
            ) : (
                <>
                    <ScrollView contentContainerStyle={styles.content}>
                        {receiverId && (
                            <View style={styles.receiverCard}>
                                <Text style={styles.receiverLabel}>Sending to:</Text>
                                <Text style={styles.receiverName}>{receiverName}</Text>
                            </View>
                        )}

                        <Text style={styles.sectionTitle}>Select a Gift</Text>

                        <View style={styles.giftsGrid}>
                            {gifts.map((gift) => (
                                <TouchableOpacity
                                    key={gift.id}
                                    style={[
                                        styles.giftCard,
                                        selectedGift?.id === gift.id && styles.giftCardSelected,
                                    ]}
                                    onPress={() => setSelectedGift(gift)}
                                >
                                    <Text style={styles.giftIcon}>{getCategoryIcon(gift.category)}</Text>
                                    <Text style={styles.giftName} numberOfLines={1}>{gift.name}</Text>
                                    <View style={styles.priceRow}>
                                        <Text style={styles.priceIcon}>💎</Text>
                                        <Text style={styles.priceText}>{gift.price}</Text>
                                    </View>
                                    {selectedGift?.id === gift.id && (
                                        <View style={styles.selectedBadge}>
                                            <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    {selectedGift && (
                        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 10 }]}>
                            <View style={styles.selectedInfo}>
                                <Text style={styles.selectedText}>
                                    {selectedGift.name} - 💎 {selectedGift.price}
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={styles.sendButton}
                                onPress={handleSendGift}
                                disabled={sending}
                            >
                                <LinearGradient
                                    colors={['#8B5CF6', '#7C3AED']}
                                    style={styles.sendGradient}
                                >
                                    {sending ? (
                                        <ActivityIndicator color="white" />
                                    ) : (
                                        <Text style={styles.sendText}>Send Gift</Text>
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    )}
                </>
            )}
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
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        padding: 20,
        paddingBottom: 120,
    },
    receiverCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    receiverLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 4,
    },
    receiverName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#000',
    },
    giftsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    giftCard: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        position: 'relative',
    },
    giftCardSelected: {
        borderColor: '#8B5CF6',
        backgroundColor: '#F3E8FF',
    },
    giftIcon: {
        fontSize: 48,
        marginBottom: 8,
    },
    giftName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        textAlign: 'center',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    priceIcon: {
        fontSize: 16,
    },
    priceText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#8B5CF6',
    },
    selectedBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    selectedInfo: {
        marginBottom: 12,
    },
    selectedText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
    },
    sendButton: {
        borderRadius: 12,
        overflow: 'hidden',
    },
    sendGradient: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    sendText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default GiftPage;
