import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withSequence, withTiming, withDelay } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface InviteFriendsPageProps {
    navigation: any;
}

const FloatingItem = ({ children, delay = 0, xOffset = 0, yOffset = -20 }: any) => {
    const translateY = useSharedValue(0);
    const rotate = useSharedValue(0);

    React.useEffect(() => {
        translateY.value = withDelay(delay, withRepeat(withSequence(withTiming(yOffset, { duration: 2000 }), withTiming(0, { duration: 2000 })), -1, true));
        rotate.value = withDelay(delay, withRepeat(withSequence(withTiming(10, { duration: 2500 }), withTiming(-10, { duration: 2500 })), -1, true));
    }, []);

    const style = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }, { rotate: `${rotate.value}deg` }],
        position: 'absolute',
    }));

    return <Animated.View style={[style, { ...xOffset }]}>{children}</Animated.View>;
};


const InviteFriendsPage: React.FC<InviteFriendsPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [showRules, setShowRules] = useState(false);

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
                <Text style={styles.headerTitle}>Invite Friends</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

                {/* Animated Hero Section */}
                <View style={styles.heroSection}>
                    <FloatingItem delay={0} xOffset={{ top: 20, right: 60 }} yOffset={10}>
                        <Text style={styles.emoji}>💎</Text>
                    </FloatingItem>
                    <FloatingItem delay={500} xOffset={{ top: 60, left: 40 }} yOffset={-15}>
                        <Text style={styles.emoji}>💎</Text>
                    </FloatingItem>
                    <FloatingItem delay={1000} xOffset={{ top: 10, right: 120 }} yOffset={10}>
                        <Text style={[styles.emoji, { fontSize: 32 }]}>💵</Text>
                    </FloatingItem>
                    <FloatingItem delay={1500} xOffset={{ top: 80, right: 30 }} yOffset={-10}>
                        <Text style={styles.emoji}>💵</Text>
                    </FloatingItem>

                    <Image source={require('../../../assets/invest.png')} style={styles.heroImage} resizeMode="contain" />
                </View>

                <View style={{ paddingHorizontal: 20 }}>
                    {/* Stats Card */}
                    <View style={styles.statsCard}>
                        <View style={styles.statCol}>
                            <Text style={styles.statLabel}>Register Invite</Text>
                            <Text style={styles.statValue}>0</Text>
                        </View>
                        <View style={styles.statCol}>
                            <Text style={styles.statLabel}>My Reward</Text>
                            <Text style={styles.statValue}>0</Text>
                        </View>
                        <View style={styles.actionCol}>
                            <TouchableOpacity onPress={() => setShowRules(true)}>
                                <LinearGradient colors={['#4A90E2', '#5B9BD5']} style={styles.smallBtn}>
                                    <Text style={styles.smallBtnText}>Rules</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <LinearGradient colors={['#FF6B9D', '#E8D5FF']} style={styles.smallBtn}>
                                    <Text style={styles.smallBtnText}>Claim</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* My Invitations */}
                    <View style={styles.contentCard}>
                        <Text style={styles.cardTitle}>My Invitations</Text>
                        <Text style={styles.emptyText}>You haven't invited anyone yet</Text>
                    </View>

                </View>

            </ScrollView>

            {/* Footer Invite Button */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <TouchableOpacity onPress={() => navigation.navigate('Invite')} style={styles.inviteButton}>
                    <LinearGradient colors={['#A8F5A8', '#90EE90']} style={styles.inviteGradient}>
                        <Text style={styles.inviteText}>Invite</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Rules Modal */}
            <Modal
                visible={showRules}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowRules(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Rules</Text>
                            <TouchableOpacity onPress={() => setShowRules(false)}>
                                <Ionicons name="close" size={24} color="black" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.rulesList}>
                            <View style={styles.ruleItem}>
                                <Text style={styles.ruleNumber}>1.</Text>
                                <Text style={styles.ruleText}>Send invitation to your Friend</Text>
                            </View>
                            <View style={styles.ruleItem}>
                                <Text style={styles.ruleNumber}>2.</Text>
                                <Text style={styles.ruleText}>Download Application from your reference and create account</Text>
                            </View>
                            <View style={styles.ruleItem}>
                                <Text style={styles.ruleNumber}>3.</Text>
                                <Text style={styles.ruleText}>On first 5 recharge Diamond you got up-to 5% of diamond which they recharge</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>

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
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    heroSection: {
        height: 250,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'visible',
        marginBottom: 20,
    },
    heroImage: {
        width: 200,
        height: 200,
    },
    emoji: {
        fontSize: 24,
    },
    statsCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    statCol: {
        flex: 1,
        alignItems: 'center',
    },
    statLabel: {
        color: '#6B7280',
        fontSize: 12,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    actionCol: {
        gap: 8,
    },
    smallBtn: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 12,
        minWidth: 70,
        alignItems: 'center',
    },
    smallBtnText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 12,
    },
    contentCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        minHeight: 150,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 12,
    },
    emptyText: {
        color: '#9CA3AF',
        fontSize: 14,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
    },
    inviteButton: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
    },
    inviteGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inviteText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 340,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    rulesList: {
        gap: 16,
    },
    ruleItem: {
        flexDirection: 'row',
        gap: 12,
    },
    ruleNumber: {
        color: '#A855F7',
        fontWeight: 'bold',
        fontSize: 16,
    },
    ruleText: {
        flex: 1,
        fontSize: 14,
        color: '#374151',
        lineHeight: 20,
    },
});

export default InviteFriendsPage;
