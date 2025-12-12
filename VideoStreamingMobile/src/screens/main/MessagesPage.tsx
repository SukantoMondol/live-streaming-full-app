import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import messageService, { Conversation } from '../../services/message.service';

const { width } = Dimensions.get('window');

interface MessagesPageProps {
    navigation: any;
}

const MessagesPage: React.FC<MessagesPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadConversations();
    }, []);

    const loadConversations = async () => {
        try {
            setLoading(true);
            const data = await messageService.getConversations();
            setConversations(data);
        } catch (error) {
            console.error('Failed to load conversations:', error);
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadConversations();
        setRefreshing(false);
    };

    const onNavigate = (screen: string) => {
        // Shared navigation logic
        if (screen === 'chat-screen') navigation.navigate('Chat');

        // Main Tab Navigation Mappings (FooterBar)
        if (screen === 'search') navigation.navigate('Search');
        if (screen === 'country') navigation.navigate('Country');
        if (screen === 'user-live') navigation.navigate('UserLive');
        if (screen === 'profile') navigation.navigate('Profile');
        if (screen === 'messages') navigation.navigate('Messages');
        if (screen === 'parrot') navigation.navigate('Parrot');
        if (screen === 'moments') navigation.navigate('Moments');
        if (screen === 'random-video-call') navigation.navigate('RandomVideoCall');
    };

    const messageCategories = [
        {
            icon: 'information',
            label: 'Official',
            bgColor: '#9333EA', // purple-600
            type: 'mci'
        },
        {
            icon: 'calendar-star',
            label: 'Event',
            bgColor: '#F472B6', // pink-500
            type: 'mci'
        },
        {
            icon: 'star-circle',
            label: 'Event',
            bgColor: '#60A5FA', // blue-400
            type: 'mci'
        },
        {
            icon: 'face-agent',
            label: 'Support',
            bgColor: '#4ADE80', // green-400
            type: 'mci'
        },
    ];



    const renderMessageItem = ({ item }: { item: Conversation }) => {
        const formatTime = (dateString: string) => {
            const date = new Date(dateString);
            return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        };

        return (
            <TouchableOpacity
                style={styles.messageItem}
                onPress={() => navigation.navigate('Chat', { partnerId: item.partnerId, partnerName: item.partner.nickname })}
            >
                <View style={styles.avatarContainer}>
                    <Image
                        source={item.partner.avatar ? { uri: item.partner.avatar } : require('../../../assets/Rectangle 22.png')}
                        style={styles.avatar}
                    />
                </View>

                <View style={styles.messageContent}>
                    <Text style={styles.senderName}>{item.partner.nickname}</Text>
                    <Text style={styles.messageText} numberOfLines={1}>
                        {item.lastMessage.isRead && (
                            <MaterialCommunityIcons name="check-all" size={14} color="#3B82F6" style={{ marginRight: 4 }} />
                        )}
                        {' '}{item.lastMessage.content}
                    </Text>
                </View>

                <View style={styles.metaContainer}>
                    <Text style={styles.timeText}>{formatTime(item.lastMessage.createdAt)}</Text>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <LinearGradient
                colors={['#D1FAE5', '#E9D5FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <Text style={styles.headerTitle}>Messages</Text>
            </View>

            <View style={styles.categoriesContainer}>
                {messageCategories.map((category, index) => (
                    <TouchableOpacity key={index} style={styles.categoryItem}>
                        <View style={[styles.categoryIcon, { backgroundColor: category.bgColor }]}>
                            <MaterialCommunityIcons name={category.icon as any} size={24} color="white" />
                        </View>
                        <Text style={styles.categoryLabel}>{category.label}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {loading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#9333EA" />
                    <Text style={{ marginTop: 10, color: '#6B7280' }}>Loading messages...</Text>
                </View>
            ) : conversations.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 }}>
                    <Text style={{ fontSize: 16, color: '#6B7280' }}>No messages yet</Text>
                </View>
            ) : (
                <FlatList
                    data={conversations}
                    keyExtractor={(item) => item.partnerId}
                    renderItem={renderMessageItem}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            )}

            <FooterBar onNavigate={onNavigate} />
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
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
    },
    categoriesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    categoryItem: {
        alignItems: 'center',
        gap: 8,
    },
    categoryIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    categoryLabel: {
        fontSize: 12,
        color: '#000',
        fontWeight: '500',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 100, // Footer space
        gap: 15,
    },
    messageItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        // Add hover effect logic if implemented, for now simple touch
    },
    avatarContainer: {
        marginRight: 15,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#fff',
    },
    messageContent: {
        flex: 1,
    },
    senderName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    messageText: {
        fontSize: 14,
        color: '#4B5563',
    },
    metaContainer: {
        alignItems: 'flex-end',
        marginLeft: 10,
    },
    timeText: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 6,
    },
    unreadBadge: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#9333EA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    unreadText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default MessagesPage;
