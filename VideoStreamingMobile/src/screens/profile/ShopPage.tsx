import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';
import { walletService } from '../../services/wallet.service';
import { authService } from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface ShopPageProps {
    navigation: any;
}

const ShopPage: React.FC<ShopPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeCategory, setActiveCategory] = useState('Frame');
    const [selectedItem, setSelectedItem] = useState(0);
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

    const handlePurchase = () => {
        const item = frameItems[selectedItem] || { name: 'Unknown', price: '0' };
        // Remove commas from price string to get number
        const priceNum = parseInt(item.price.replace(/,/g, ''), 10);

        Alert.alert('Purchase', `Are you sure you want to purchase ${item.name}?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Confirm',
                onPress: async () => {
                    try {
                        const result = await walletService.purchaseItem(item.name, priceNum);
                        if (result.success) {
                            Alert.alert('Success', result.message);
                            fetchBalance();
                        }
                    } catch (error) {
                        console.error(error);
                        Alert.alert('Error', 'Purchase failed: Insufficient diamonds');
                    }
                }
            }
        ]);
    };

    const categories = [
        { name: 'Frame', icon: '👑' },
        { name: 'Party Theme', icon: '🎉' },
        { name: 'Chat Bubble', icon: '💬' },
        { name: 'Special ID', icon: '🆔' },
        { name: 'Entrance', icon: '🚪' },
        { name: 'Ride', icon: '🚗' },
    ];

    const frameItems = [
        { name: 'Angel', price: '360,000', image: '👼', bg: ['#FCE7F3', '#FBCFE8'] as const },
        { name: 'Floral Bike', price: '360,000', image: '🚲', bg: ['#F3F4F6', '#E5E7EB'] as const },
        { name: 'Crown', price: '360,000', image: '👑', bg: ['#E0F2FE', '#BAE6FD'] as const },
        { name: 'Hearts', price: '360,000', image: '💖', bg: ['#FCE7F3', '#FBCFE8'] as const },
        { name: 'Star', price: '360,000', image: '⭐', bg: ['#FEF3C7', '#FDE68A'] as const },
        { name: 'Wing', price: '360,000', image: '🦋', bg: ['#E0E7FF', '#C7D2FE'] as const },
    ];

    const rideItems = [
        { name: 'Pink Rose Carriage', price: '360,000', image: '🚗', bg: ['#FCE7F3', '#FBCFE8'] as const },
        { name: 'Ultimate Sports', price: '360,000', image: '🏎️', bg: ['#E0E7FF', '#C7D2FE'] as const },
        { name: 'Luxury Beauty', price: '360,000', image: '🚘', bg: ['#E0F2FE', '#BAE6FD'] as const },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#D4F4DD', '#E8D5FF'] as const}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{activeCategory || 'Shop'}</Text>
                <View style={styles.balanceTag}>
                    <Text style={{ fontSize: 12 }}>💎 {balance.diamonds}</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20 }}>

                {/* Categories Grid */}
                <View style={styles.categoriesGrid}>
                    {categories.map((cat, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.catButton,
                                activeCategory === cat.name && styles.catButtonActive
                            ]}
                            onPress={() => {
                                setActiveCategory(cat.name);
                                setSelectedItem(0);
                            }}
                        >
                            <Text style={styles.catIcon}>{cat.icon}</Text>
                            <Text style={styles.catName}>{cat.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {activeCategory === 'Frame' && (
                    <>
                        {/* Featured Item Preview */}
                        <View style={styles.featuredContainer}>
                            <LinearGradient
                                colors={frameItems[selectedItem]?.bg || (['#F3F4F6', '#E5E7EB'] as const)}
                                style={styles.featuredBox}
                            >
                                <Text style={{ fontSize: 80 }}>
                                    {frameItems[selectedItem]?.image || '👼'}
                                </Text>
                            </LinearGradient>
                            <Text style={styles.featuredName}>{frameItems[selectedItem]?.name || 'Angel'}</Text>
                        </View>

                        {/* Items Grid */}
                        <View style={styles.itemsGrid}>
                            {frameItems.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.itemCard,
                                        selectedItem === index && styles.itemCardSelected
                                    ]}
                                    onPress={() => setSelectedItem(index)}
                                >
                                    <View style={styles.itemImageContainer}>
                                        <Text style={{ fontSize: 32 }}>{item.image}</Text>
                                    </View>
                                    <View style={styles.itemInfo}>
                                        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                                        <Text style={styles.itemPrice}>💎 {item.price}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </>
                )}

                {(activeCategory === 'Ride' || activeCategory === 'Entrance') && (
                    <View style={styles.itemsGrid}>
                        {rideItems.map((item, index) => (
                            <View key={index} style={styles.itemCard}>
                                <View style={[styles.itemImageContainer, { backgroundColor: '#E0F2FE' }]}>
                                    <Text style={{ fontSize: 40 }}>{item.image}</Text>
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                                    <Text style={styles.itemPrice}>💎 {item.price}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

            </ScrollView>

            {/* Purchase Bar */}
            {activeCategory === 'Frame' && (
                <View style={[styles.purchaseBar, { paddingBottom: insets.bottom + 20 }]}>
                    <View style={styles.priceContainer}>
                        <Text style={{ fontSize: 20 }}>💎</Text>
                        <Text style={styles.totalPrice}>{frameItems[selectedItem]?.price || '360,000'}</Text>
                    </View>
                    <TouchableOpacity style={styles.purchaseButton} onPress={handlePurchase}>
                        <LinearGradient
                            colors={['#A855F7', '#3B82F6'] as const}
                            style={styles.purchaseGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.purchaseText}>Purchase</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            )}

            {/* Footer is hidden or handled by Purchase Bar overlap, but user typically wants it. 
          Given the Purchase Bar is fixed, we might not render FooterBar here or handle z-index.
          Usually Shop is a sub-screen without main tabs, but if needed:
      */}
            {/* <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
            <FooterBar />
      </View> */}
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
    balanceTag: {
        backgroundColor: 'rgba(255,255,255,0.8)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24,
    },
    catButton: {
        width: (width - 40 - 24) / 3,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    catButtonActive: {
        borderWidth: 2,
        borderColor: '#A855F7',
    },
    catIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    catName: {
        fontSize: 12,
        fontWeight: '500',
        color: '#374151',
        textAlign: 'center',
    },
    featuredContainer: {
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        marginBottom: 24,
    },
    featuredBox: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    featuredName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    itemsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    itemCard: {
        width: (width - 40 - 24) / 3,
        backgroundColor: 'white',
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    itemCardSelected: {
        borderWidth: 2,
        borderColor: '#F97316',
    },
    itemImageContainer: {
        height: 80,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemInfo: {
        padding: 8,
    },
    itemName: {
        fontSize: 12,
        color: '#4B5563',
        marginBottom: 2,
    },
    itemPrice: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#EA580C',
    },
    purchaseBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    purchaseButton: {
        paddingHorizontal: 32,
        height: 48,
        borderRadius: 12,
        overflow: 'hidden',
    },
    purchaseGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    purchaseText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default ShopPage;
