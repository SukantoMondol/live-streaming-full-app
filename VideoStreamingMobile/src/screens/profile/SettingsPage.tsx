import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';
import authService from '../../services/auth.service';

interface SettingsPageProps {
    navigation: any;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [pipEnabled, setPipEnabled] = useState(true);

    const handleLogout = async () => {
        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Log Out",
                    style: "destructive",
                    onPress: async () => {
                        await authService.logout();
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Splash' }],
                        });
                    }
                }
            ]
        );
    };

    const handleClearCache = () => {
        Alert.alert('Success', 'Cache cleared successfully!');
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E8F8F0', '#F5E8FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>
                <View style={styles.settingsCard}>

                    <TouchableOpacity
                        style={styles.settingItem}
                        onPress={() => navigation.navigate('AccountSecurity')}
                    >
                        <View style={{ flex: 1 }}>
                            <Text style={styles.settingLabel}>Account and Security</Text>
                            <Text style={styles.securityLow}>Manage password and devices</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('PrivacySettings')}>
                        <Text style={styles.settingLabel}>Privacy Settings</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingLabel}>Language Setting</Text>
                        <Text style={{ marginRight: 8, color: '#6B7280' }}>English</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('Blacklist')}>
                        <Text style={styles.settingLabel}>Blacklist</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <View style={styles.settingItem}>
                        <Text style={styles.settingLabel}>Out-of-app Picture-in-Picture</Text>
                        <Switch
                            value={pipEnabled}
                            onValueChange={setPipEnabled}
                            trackColor={{ false: "#767577", true: "#3B82F6" }}
                            thumbColor={pipEnabled ? "#fff" : "#f4f3f4"}
                        />
                    </View>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('AboutUs')}>
                        <Text style={styles.settingLabel}>About Us</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Text style={styles.versionText}>v1.0.0</Text>
                            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('Feedback')}>
                        <Text style={styles.settingLabel}>Feedback & Rating</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={handleClearCache}>
                        <Text style={styles.settingLabel}>Clear Cache</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Text style={styles.versionText}>24 MB</Text>
                            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
            </ScrollView>

            <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
                <FooterBar />
            </View>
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
        backgroundColor: '#E9D5FF',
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
    settingsCard: {
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 16,
        marginTop: 20,
        overflow: 'hidden',
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1F2937',
    },
    securityLow: {
        color: '#EF4444',
        fontSize: 12,
        marginTop: 4,
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 20,
    },
    versionText: {
        color: '#6B7280',
        fontSize: 14,
    },
    logoutButton: {
        backgroundColor: '#E5E7EB',
        marginTop: 30,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    logoutText: {
        color: '#EF4444',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default SettingsPage;
