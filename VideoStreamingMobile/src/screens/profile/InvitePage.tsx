import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Clipboard, Alert, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

interface InvitePageProps {
    navigation: any;
}

const InvitePage: React.FC<InvitePageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [showInvitePopup, setShowInvitePopup] = useState(true);
    const invitationCode = 'AB1234';

    const copyToClipboard = () => {
        // Clipboard.setString(invitationCode); // Deprecated in some versions, but standard in RN
        Alert.alert('Copied', 'Invitation code copied to clipboard!');
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F5F5F5', '#E8E8E8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Invite</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>

                {/* Main Invite Button */}
                <TouchableOpacity
                    style={styles.mainInviteBtn}
                    onPress={() => setShowInvitePopup(true)}
                >
                    <LinearGradient colors={['#4A90E2', '#357ABD']} style={styles.mainInviteGradient}>
                        <Text style={styles.mainInviteText}>Invite</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Invitation Code Box */}
                <View style={styles.codeRow}>
                    <LinearGradient colors={['#FFD700', '#FFA500']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.codeBox}>
                        <View style={styles.codeContent}>
                            <Text style={styles.codeLabel}>My Invitation code:</Text>
                            <Text style={styles.codeValue}>{invitationCode}</Text>
                        </View>
                        <TouchableOpacity onPress={copyToClipboard} style={styles.copyBtn}>
                            <Ionicons name="copy-outline" size={18} color="black" />
                        </TouchableOpacity>
                    </LinearGradient>

                    <TouchableOpacity style={styles.rulesBtn}>
                        <LinearGradient colors={['#FF4444', '#CC0000']} style={styles.rulesGradient}>
                            <Text style={styles.rulesBtnText}>Rules</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Register Invite Cards */}
                <View style={styles.cardsGrid}>
                    {[1, 2, 3].map((i) => (
                        <View key={i} style={styles.gridCard}>
                            <View style={styles.cardIconCircle}>
                                <Ionicons name="person-add" size={20} color="#9CA3AF" />
                            </View>
                            <Text style={styles.cardText}>Register Invite</Text>
                        </View>
                    ))}
                </View>

                {/* Lorem Text */}
                <View style={{ marginBottom: 20 }}>
                    <Text style={styles.loremText}>
                        Invite your friends to join and earn rewards together! Share your unique code or link to get started.
                    </Text>
                </View>

                {/* My Invitations */}
                <View style={styles.invitationsCard}>
                    <Text style={styles.cardHeader}>My Invitations</Text>
                    <Text style={styles.loremText}>
                        Track your invitation history here.
                    </Text>
                </View>

            </ScrollView>

            {/* Invite Popup */}
            <Modal
                visible={showInvitePopup}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowInvitePopup(false)}
            >
                <View style={styles.popupOverlay}>
                    <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowInvitePopup(false)} />

                    <View style={[styles.popupContent, { paddingBottom: insets.bottom + 20 }]}>
                        <View style={styles.popupHeader}>
                            <Text style={styles.popupTitle}>Invite user</Text>
                            <TouchableOpacity onPress={() => setShowInvitePopup(false)}>
                                <Ionicons name="close" size={24} color="black" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.shareLabel}>Share To</Text>

                        <View style={styles.shareGrid}>
                            <TouchableOpacity style={styles.shareItem}>
                                <View style={[styles.shareIcon, { backgroundColor: '#3B82F6' }]}>
                                    <Ionicons name="link" size={24} color="white" />
                                </View>
                                <Text style={styles.shareText}>Copy Link</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.shareItem}>
                                <View style={[styles.shareIcon, { backgroundColor: '#F97316' }]}>
                                    <Ionicons name="image" size={24} color="white" />
                                </View>
                                <Text style={styles.shareText}>Image</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.shareItem}>
                                <View style={[styles.shareIcon, { backgroundColor: '#22C55E' }]}>
                                    <Ionicons name="logo-whatsapp" size={24} color="white" />
                                </View>
                                <Text style={styles.shareText}>WhatsApp</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.shareItem}>
                                <View style={[styles.shareIcon, { backgroundColor: '#2563EB' }]}>
                                    <Ionicons name="logo-facebook" size={24} color="white" />
                                </View>
                                <Text style={styles.shareText}>Facebook</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={styles.popupInviteBtn}
                            onPress={() => setShowInvitePopup(false)}
                        >
                            <LinearGradient colors={['#FFD700', '#FFA500']} style={styles.popupInviteGradient}>
                                <Text style={styles.popupInviteText}>Invite Now</Text>
                            </LinearGradient>
                        </TouchableOpacity>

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
    mainInviteBtn: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    mainInviteGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainInviteText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
    codeRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    codeBox: {
        flex: 1,
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    codeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    codeLabel: {
        fontSize: 12,
        color: 'black',
        fontWeight: '500',
    },
    codeValue: {
        fontSize: 14,
        color: 'black',
        fontWeight: 'bold',
    },
    copyBtn: {
        padding: 4,
    },
    rulesBtn: {
        borderRadius: 12,
        overflow: 'hidden',
        width: 80,
    },
    rulesGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rulesBtnText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    cardsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    gridCard: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    cardIconCircle: {
        width: 40,
        height: 40,
        backgroundColor: '#F3F4F6',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardText: {
        fontSize: 10,
        color: '#4B5563',
        textAlign: 'center',
        fontWeight: '500',
    },
    loremText: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
    },
    invitationsCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    cardHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 12,
    },
    popupOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    popupContent: {
        backgroundColor: '#F5F5F5',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
    },
    popupHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    popupTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    shareLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4B5563',
        marginBottom: 16,
    },
    shareGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    shareItem: {
        alignItems: 'center',
        flex: 1,
    },
    shareIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    shareText: {
        fontSize: 12,
        color: '#4B5563',
    },
    popupInviteBtn: {
        height: 50,
        borderRadius: 12,
        overflow: 'hidden',
    },
    popupInviteGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    popupInviteText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default InvitePage;
