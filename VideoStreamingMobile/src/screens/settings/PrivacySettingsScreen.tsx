import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import userService from '../../services/user.service';
import authService from '../../services/auth.service';

interface PrivacySettingsScreenProps {
    navigation: any;
}

const PrivacySettingsScreen: React.FC<PrivacySettingsScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [hideLocation, setHideLocation] = useState(false);
    const [hideOnline, setHideOnline] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const user = await authService.getCurrentUser();
            if (user) {
                setHideLocation(!!user.hideLocation);
                setHideOnline(!!user.hideOnline);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const updateSetting = async (key: 'hideLocation' | 'hideOnline', value: boolean) => {
        try {
            if (key === 'hideLocation') setHideLocation(value);
            if (key === 'hideOnline') setHideOnline(value);

            const user = await authService.getCurrentUser();
            if (user) {
                await userService.updateProfile(user.id, { [key]: value });
            }
        } catch (error) {
            console.error('Failed to update setting', error);
            // Revert on failure
            if (key === 'hideLocation') setHideLocation(!value);
            if (key === 'hideOnline') setHideOnline(!value);
        }
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Privacy Settings</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Visibility</Text>
                    <View style={styles.item}>
                        <Text style={styles.itemText}>Hide Location</Text>
                        <Switch
                            value={hideLocation}
                            onValueChange={(val) => updateSetting('hideLocation', val)}
                            trackColor={{ false: '#D1D5DB', true: '#A855F7' }}
                            thumbColor="white"
                        />
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.itemText}>Hide Online Status</Text>
                        <Switch
                            value={hideOnline}
                            onValueChange={(val) => updateSetting('hideOnline', val)}
                            trackColor={{ false: '#D1D5DB', true: '#A855F7' }}
                            thumbColor="white"
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Interactions</Text>
                    <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('Blacklist')}>
                        <Text style={styles.itemText}>Blocked Users</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <FooterBar />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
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
    content: {
        paddingTop: 20,
    },
    section: {
        marginBottom: 24,
        backgroundColor: 'white',
        paddingVertical: 8,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#6B7280',
        marginLeft: 20,
        marginBottom: 8,
        marginTop: 8,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    linkItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    itemText: {
        fontSize: 16,
        color: '#1F2937',
    },
});

export default PrivacySettingsScreen;
