import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface RewardsScreenProps {
    navigation: any;
}

const RewardsScreen: React.FC<RewardsScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Task');

    // Add wallet service call here
    // import { walletService } from '../../services/wallet.service'; // Ensure imported

    const handleClaim = async (task: any) => {
        if (task.status === 'claimed') return;
        try {
            // await walletService.claimDailyReward();
            console.log('Claiming', task.title);
        } catch (e) {
            console.error(e);
        }
    };

    const tasks = [
        {
            title: 'call match 0/1',
            const [loading, setLoading] = React.useState(false);

            // Add wallet service import at top
            // import { walletService } from '../../services/wallet.service';

            const handleClaim = async (task: any) => {
                if (task.status === 'claimed') return;
                // For demonstration, map specific task to daily reward API
                // Real app would have task IDs
                try {
                    // const result = await walletService.claimDailyReward();
                    // Alert.alert('Success', result.message);
                    // Update local state to show claimed
                } catch (e) {
                    console.error(e);
                }
            };

            const tasks = [
                reward: '100',
                status: 'claimed',
        },
        {
            title: 'Friend interaction 0/1',
            description: 'Send 5 messages to each other with friends',
            reward: '50',
            status: 'go',
        },
        {
            title: 'To attend a party 0/1',
            description: 'Speak for more than 1 minutes in the party room',
            reward: '100',
            status: 'go',
        },
        {
            title: 'invite Friend 0/1',
            description: 'invite friend when they join app with your refrence you get extra',
            reward: '200',
            status: 'go',
        },
        {
            title: 'invite Friend 0/1',
            description: 'invite friend when they join app & top-up 15k with your reference you get extra',
            reward: '1000',
            status: 'go',
        },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#D4F4DD', '#E8D5FF', '#F5F5F5'] as const}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Rewards</Text>
                    <View style={{ width: 32 }} />
                </View>

                {/* Navigation Tabs */}
                <View style={styles.tabContainer}>
                    {['Task', 'Host Reward', 'Invite'].map(tab => {
                        const isActive = activeTab === tab;
                        return (
                            <TouchableOpacity
                                key={tab}
                                style={[styles.tabBtn, isActive ? styles.tabBtnActive : styles.tabBtnInactive]}
                                onPress={() => setActiveTab(tab)}
                            >
                                {isActive && tab !== 'Host Reward' ? (
                                    <LinearGradient
                                        colors={['#FF6B9D', '#9B59B6'] as const}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={StyleSheet.absoluteFill}
                                    />
                                ) : null}
                                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {activeTab === 'Task' && (
                    <>
                        <View style={styles.timerBadgeContainer}>
                            <LinearGradient
                                colors={['#9B59B6', '#8E44AD'] as const}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.timerBadge}
                            >
                                <Text style={styles.timerText}>23:59:50</Text>
                            </LinearGradient>
                        </View>

                        {/* Require Section */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>Require</Text>
                                <Text style={styles.diamondIcon}>💎</Text>
                                <Text style={styles.requireCount}>x50</Text>
                            </View>
                            <Text style={styles.cardSub}>Need to be completed in 3 days</Text>

                            {/* Progress Bar with Chests */}
                            <View style={styles.progressContainer}>
                                <View style={styles.track}>
                                    <View style={[styles.fill, { width: '10%' }]} />
                                </View>
                                {/* Markers and Chests absolute */}
                                <View style={[styles.marker, { left: 0 }]}>
                                    <View style={styles.chestBox}><Text>📦</Text></View>
                                    <Text style={styles.chestLabel}>Day 1</Text>
                                </View>
                                <View style={[styles.marker, { left: '33%' }]}>
                                    <View style={styles.chestBox}><Text>📦</Text></View>
                                    <Text style={styles.chestLabel}>Day 2</Text>
                                </View>
                                <View style={[styles.marker, { left: '66%' }]}>
                                    <View style={styles.chestBox}><Text>📦</Text></View>
                                    <Text style={styles.chestLabel}>Day 3</Text>
                                </View>
                                <View style={[styles.marker, { right: 0 }]}>
                                    <LinearGradient
                                        colors={['#60A5FA', '#A855F7'] as const}
                                        style={styles.bigChestBox}
                                    >
                                        <Text style={{ fontSize: 24 }}>👑</Text>
                                    </LinearGradient>
                                </View>
                            </View>
                        </View>

                        {/* Reward Items grid */}
                        <View style={styles.grid}>
                            {[
                                { icon: '🚀', label: 'Decor - Star Trek', bg: ['#93C5FD', '#C084FC'] as const },
                                { icon: '🏍️', label: 'Bike Fire', bg: ['#FDE047', '#FB923C'] as const },
                                { icon: '🏎️', label: 'Ferrari car', bg: ['#FCA5A5', '#EF4444'] as const },
                                { icon: '👑', label: 'Goddess Crown', bg: ['#F9A8D4', '#FACC15'] as const },
                            ].map((item, i) => (
                                <View key={i} style={styles.gridItem}>
                                    <LinearGradient colors={item.bg} style={styles.gridIconBg}>
                                        <Text style={{ fontSize: 24 }}>{item.icon}</Text>
                                    </LinearGradient>
                                    <Text style={styles.gridLabel}>{item.label}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Day Task List */}
                        <View>
                            <View style={styles.taskHeader}>
                                <Text style={styles.sectionTitle}>Day Task</Text>
                                <View style={styles.obtainedRow}>
                                    <Text style={styles.obtainedLabel}>Obtained today:</Text>
                                    <Text>💎</Text>
                                    <Text style={styles.obtainedValue}>x0</Text>
                                </View>
                            </View>

                            {tasks.map((task, index) => (
                                <View key={index} style={styles.taskCard}>
                                    <View style={styles.taskTop}>
                                        <View style={styles.taskInfo}>
                                            <Text style={styles.taskTitle}>{task.title}</Text>
                                            <Text style={styles.taskDesc}>{task.description}</Text>
                                        </View>
                                        <View style={styles.taskReward}>
                                            <Text>💎</Text>
                                            <Text style={styles.taskRewardValue}>x{task.reward}</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity
                                        style={[
                                            styles.actionBtn,
                                            task.status === 'claimed' ? { backgroundColor: '#22C55E' } : { backgroundColor: '#A855F7' }
                                        ]}
                                    >
                                        <Text style={styles.actionBtnText}>{task.status === 'claimed' ? 'Claimed' : 'Go'}</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    </>
                )}

                {activeTab === 'Host Reward' && (
                    <View style={styles.hostContainer}>
                        <LinearGradient
                            colors={['#9B59B6', '#8E44AD'] as const}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.rateBanner}
                        >
                            <Text style={styles.rateText}>10,000 💰 = 1$</Text>
                        </LinearGradient>

                        <View style={styles.card}>
                            <View style={styles.incomeHeader}>
                                <View>
                                    <Text style={styles.incomeDate}>(June 10- June 16)</Text>
                                    <Text style={styles.incomeTitle}>Income in the past 7 days</Text>
                                </View>
                                <View style={styles.salaryRight}>
                                    <Text style={styles.salaryLabel}>Today Hourly Salary</Text>
                                    <View style={styles.salaryValueRow}>
                                        <Text>💰</Text>
                                        <Text style={styles.salaryValue}>1000</Text>
                                    </View>
                                </View>
                            </View>
                            {/* Upgrade UI Placeholder - implementing visual structure */}
                            <View style={styles.upgradeSection}>
                                <Text style={styles.upgradeTitle}>Upgrade to</Text>
                                <View style={styles.salaryTrack}>
                                    <View style={[styles.salaryFill, { width: '25%' }]} />
                                    <View style={styles.salaryNodes}>
                                        {['1000/H', '2000/H', '2500/H', '3500/H'].map((label, i) => (
                                            <View key={i} style={styles.salaryNode}>
                                                <View style={[styles.nodeCircle, i === 0 && styles.nodeActive]}>
                                                    <Text>💰</Text>
                                                </View>
                                                <Text style={styles.nodeLabel}>{label}</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                                <View style={styles.nextLevelRow}>
                                    <Text style={styles.nextLevelLabel}>Tomorrow Level up need</Text>
                                    <Text>💰</Text>
                                    <Text style={styles.nextLevelValue}>99000</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>Start live to get salary</Text>
                            <View style={styles.liveProgressRow}>
                                <View style={styles.liveIconCircle}>
                                    <Ionicons name="time" size={24} color="#9B59B6" />
                                </View>
                                <View style={styles.liveInfo}>
                                    <Text style={styles.liveInfoTitle}>Today Live Duration 60 minutes</Text>
                                    <View style={styles.miniTrack}>
                                        <View style={[styles.miniFill, { width: '0%' }]} />
                                    </View>
                                    <Text style={styles.miniLabel}>0/60Mins</Text>
                                </View>
                                <TouchableOpacity style={styles.claimBtn} disabled>
                                    <Text>💰 Claim</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}

                {activeTab === 'Invite' && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Invite content coming soon</Text>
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
        paddingHorizontal: 20,
        paddingBottom: 15,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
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
    tabContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    tabBtn: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#E5E7EB',
    },
    tabBtnActive: {
        // Background handled by linear gradient overlay
    },
    tabBtnInactive: {
        backgroundColor: '#E5E7EB',
    },
    tabText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4B5563',
        zIndex: 1,
    },
    tabTextActive: {
        color: 'white',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    timerBadgeContainer: {
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    timerBadge: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 16,
    },
    timerText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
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
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    diamondIcon: {
        color: '#EC4899',
        fontSize: 16,
    },
    requireCount: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    cardSub: {
        color: '#4B5563',
        fontSize: 12,
        marginBottom: 24,
    },
    progressContainer: {
        height: 80,
        justifyContent: 'center',
    },
    track: {
        height: 8,
        backgroundColor: '#E5E7EB',
        borderRadius: 4,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        backgroundColor: '#60A5FA',
    },
    marker: {
        position: 'absolute',
        alignItems: 'center',
        top: 0,
    },
    chestBox: {
        width: 40,
        height: 40,
        backgroundColor: '#D97706',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    chestLabel: {
        fontSize: 10,
        color: '#4B5563',
    },
    bigChestBox: {
        width: 56,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        top: -8,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 20,
    },
    gridItem: {
        width: (width - 40 - 36) / 4,
        alignItems: 'center',
    },
    gridIconBg: {
        width: 56,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    gridLabel: {
        fontSize: 10,
        textAlign: 'center',
        color: '#374151',
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    obtainedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    obtainedLabel: {
        fontSize: 12,
        color: '#4B5563',
    },
    obtainedValue: {
        fontWeight: 'bold',
        fontSize: 12,
    },
    taskCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    taskTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    taskInfo: {
        flex: 1,
        paddingRight: 10,
    },
    taskTitle: {
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 4,
    },
    taskDesc: {
        fontSize: 12,
        color: '#4B5563',
        lineHeight: 16,
    },
    taskReward: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    taskRewardValue: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    actionBtn: {
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    actionBtnText: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
    },
    hostContainer: {
        gap: 20,
    },
    rateBanner: {
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    rateText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    incomeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    incomeDate: {
        fontSize: 10,
        color: '#6B7280',
        marginBottom: 2,
    },
    incomeTitle: {
        fontWeight: '600',
        fontSize: 14,
    },
    salaryRight: {
        alignItems: 'flex-end',
    },
    salaryLabel: {
        fontSize: 10,
        color: '#4B5563',
    },
    salaryValueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    salaryValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    upgradeSection: {
        marginTop: 10,
    },
    upgradeTitle: {
        fontWeight: '600',
        marginBottom: 16,
    },
    salaryTrack: {
        height: 48,
        backgroundColor: '#F3F4F6',
        borderRadius: 24,
        justifyContent: 'center',
        paddingHorizontal: 4,
        marginBottom: 20,
    },
    salaryFill: {
        position: 'absolute',
        left: 4,
        top: 4,
        bottom: 4,
        backgroundColor: '#F97316',
        borderRadius: 20,
    },
    salaryNodes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    salaryNode: {
        alignItems: 'center',
    },
    nodeCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    nodeActive: {
        backgroundColor: '#F97316',
    },
    nodeLabel: {
        fontSize: 10,
        fontWeight: '600',
    },
    nextLevelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    nextLevelLabel: {
        fontSize: 12,
        color: '#4B5563',
    },
    nextLevelValue: {
        fontWeight: 'bold',
    },
    liveProgressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginTop: 16,
    },
    liveIconCircle: {
        width: 48,
        height: 48,
        backgroundColor: '#F3E8FF',
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    liveInfo: {
        flex: 1,
    },
    liveInfoTitle: {
        fontSize: 14,
        fontWeight: '500',
    },
    miniTrack: {
        height: 6,
        backgroundColor: '#E5E7EB',
        borderRadius: 3,
        marginTop: 8,
        marginBottom: 4,
    },
    miniFill: {
        height: '100%',
        backgroundColor: '#A855F7',
        borderRadius: 3,
    },
    miniLabel: {
        fontSize: 10,
        color: '#6B7280',
    },
    claimBtn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
    },
    emptyContainer: {
        paddingVertical: 60,
        alignItems: 'center',
    },
    emptyText: {
        color: '#6B7280',
        fontSize: 14,
    },
});

export default RewardsScreen;
