import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, ActivityIndicator, StatusBar, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import agencyService, { Agency } from '../../services/agency.service';
import FooterBar from '../../components/FooterBar';

interface JoinAgencyScreenProps {
    navigation: any;
}

const JoinAgencyScreen: React.FC<JoinAgencyScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAgencies();
    }, []);

    const fetchAgencies = async () => {
        try {
            setLoading(true);
            const data = await agencyService.getAgencies();
            setAgencies(data);
        } catch (error) {
            console.error('Failed to fetch agencies:', error);
            // Mock data for demo if backend is not ready
            setAgencies([
                { id: '1', name: 'Star Agency', description: 'Best agency via WorldLive', memberCount: 120, logo: 'https://via.placeholder.com/100', ownerId: '1', createdAt: '' },
                { id: '2', name: 'Moonlight Team', description: 'Join us for success', memberCount: 85, logo: 'https://via.placeholder.com/100', ownerId: '2', createdAt: '' },
                { id: '3', name: 'Sunshine Talent', description: 'Rising stars mostly welcome', memberCount: 200, logo: 'https://via.placeholder.com/100', ownerId: '3', createdAt: '' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleJoin = async (agency: Agency) => {
        Alert.alert(
            'Join Agency',
            `Do you want to apply to join ${agency.name}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: async () => {
                        try {
                            await agencyService.joinAgency(agency.id);
                            Alert.alert('Success', 'Application sent successfully!');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to send application');
                        }
                    }
                }
            ]
        );
    };

    const onNavigate = (screen: string) => {
        if (screen === 'home') navigation.navigate('MainTabs', { screen: 'Home' });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <LinearGradient
                colors={['#E8F8F0', '#F5E8FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Join Agency</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.introSection}>
                    <Text style={styles.introTitle}>Explore Agencies</Text>
                    <Text style={styles.introSub}>Find the perfect team to grow your talent</Text>
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color="#8B5CF6" style={{ marginTop: 40 }} />
                ) : (
                    <View style={styles.listContainer}>
                        {agencies.map(agency => (
                            <View key={agency.id} style={styles.card}>
                                <View style={styles.cardLeft}>
                                    <View style={styles.logoContainer}>
                                        <Ionicons name="people" size={24} color="#8B5CF6" />
                                    </View>
                                    <View>
                                        <Text style={styles.agencyName}>{agency.name}</Text>
                                        <Text style={styles.agencyDesc} numberOfLines={1}>{agency.description}</Text>
                                        <Text style={styles.memberCount}>{agency.memberCount} members</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={styles.joinButton}
                                    onPress={() => handleJoin(agency)}
                                >
                                    <Text style={styles.joinText}>Apply</Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                        {agencies.length === 0 && (
                            <Text style={styles.emptyText}>No agencies found</Text>
                        )}
                    </View>
                )}
            </ScrollView>

            <FooterBar onNavigate={onNavigate} />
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
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    introSection: {
        marginBottom: 24,
    },
    introTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 4,
    },
    introSub: {
        fontSize: 14,
        color: '#6B7280',
    },
    listContainer: {
        gap: 16,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    logoContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F3E8FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    agencyName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    agencyDesc: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 2,
    },
    memberCount: {
        fontSize: 11,
        color: '#8B5CF6',
        fontWeight: '500',
    },
    joinButton: {
        backgroundColor: '#8B5CF6',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    joinText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        color: '#6B7280',
        marginTop: 40,
    }
});

export default JoinAgencyScreen;
