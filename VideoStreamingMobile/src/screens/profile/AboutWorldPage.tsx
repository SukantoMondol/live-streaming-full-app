import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AboutWorldPageProps {
    navigation: any;
}

const AboutWorldPage: React.FC<AboutWorldPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const policies = [
        'Privacy Policy',
        'Terms of Service',
        'Live Agreement',
        'User Recharge Agreement',
        'No Child Endangerment Policy'
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E9D5FF', '#FCE7F3']}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>About World</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Main Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.titleSection}>
                        <Text style={styles.appName}>World Live</Text>
                        <Text style={styles.version}>Version 5.2.392.1128</Text>
                    </View>

                    <View style={styles.descriptionSection}>
                        <Text style={styles.descriptionText}>
                            World Live is a revolutionary live streaming platform that brings people together from around the world. Experience the magic of real-time connections, entertainment, and community building.
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.featuresSection}>
                        <Text style={styles.sectionHeader}>Features</Text>
                        <View style={styles.bulletList}>
                            <Text style={styles.bulletItem}>• Live streaming and video calls</Text>
                            <Text style={styles.bulletItem}>• Interactive games and entertainment</Text>
                            <Text style={styles.bulletItem}>• Virtual gifts and rewards</Text>
                            <Text style={styles.bulletItem}>• Multi-language support</Text>
                            <Text style={styles.bulletItem}>• Global community connections</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.contactSection}>
                        <Text style={styles.sectionHeader}>Contact Us</Text>
                        <View style={styles.contactList}>
                            <Text style={styles.contactItem}>Email: support@worldlive.com</Text>
                            <Text style={styles.contactItem}>Website: www.worldlive.com</Text>
                            <Text style={styles.contactItem}>Customer Service: 24/7 Available</Text>
                        </View>
                    </View>
                </View>

                {/* Policy Links Card */}
                <View style={styles.linksCard}>
                    {policies.map((policy, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.linkRow,
                                index === policies.length - 1 && styles.lastLinkRow
                            ]}
                        >
                            <Text style={styles.linkText}>{policy}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.copyright}>© 2024 World Live. All rights reserved.</Text>
                </View>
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
        color: '#1F2937',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    infoCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
    },
    titleSection: {
        alignItems: 'center',
        marginBottom: 20,
    },
    appName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 4,
    },
    version: {
        color: '#4B5563',
        fontSize: 14,
    },
    descriptionSection: {
        marginBottom: 20,
    },
    descriptionText: {
        textAlign: 'center',
        color: '#374151',
        fontSize: 14,
        lineHeight: 22,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.1)',
        marginVertical: 16,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 12,
    },
    featuresSection: {},
    bulletList: {
        gap: 8,
    },
    bulletItem: {
        color: '#4B5563',
        fontSize: 14,
    },
    contactSection: {},
    contactList: {
        gap: 8,
    },
    contactItem: {
        color: '#4B5563',
        fontSize: 14,
    },
    linksCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 16,
        marginBottom: 20,
    },
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    lastLinkRow: {
        borderBottomWidth: 0,
    },
    linkText: {
        fontSize: 15,
        fontWeight: '500',
        color: '#1F2937',
    },
    footer: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    copyright: {
        color: '#9CA3AF',
        fontSize: 12,
    },
});

export default AboutWorldPage;
