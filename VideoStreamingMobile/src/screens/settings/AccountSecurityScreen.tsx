import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';

interface AccountSecurityScreenProps {
    navigation: any;
}

const AccountSecurityScreen: React.FC<AccountSecurityScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const handleAction = (action: string) => {
        Alert.alert('Coming Soon', `${action} feature is under development.`);
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Account Security</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity style={styles.item} onPress={() => handleAction('Change Password')}>
                    <Text style={styles.itemText}>Change Password</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={() => handleAction('Phone Binding')}>
                    <Text style={styles.itemText}>Phone Number Binding</Text>
                    <View style={styles.row}>
                        <Text style={styles.valueText}>Bound</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={() => handleAction('Two-Factor Auth')}>
                    <Text style={styles.itemText}>Two-Factor Authentication</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.item} onPress={() => handleAction('Device Management')}>
                    <Text style={styles.itemText}>Device Management</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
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
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    itemText: {
        fontSize: 16,
        color: '#1F2937',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    valueText: {
        fontSize: 14,
        color: '#6B7280',
    },
});

export default AccountSecurityScreen;
