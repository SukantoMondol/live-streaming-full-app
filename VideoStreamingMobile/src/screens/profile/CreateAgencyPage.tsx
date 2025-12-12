import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions, StatusBar, TextInput, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';
import agencyService from '../../services/agency.service';

const { width } = Dimensions.get('window');

interface CreateAgencyPageProps {
    navigation: any;
}

const CreateAgencyPage: React.FC<CreateAgencyPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        worldLiveId: '',
        verificationCode: '',
        country: '',
        description: '',
        whatsapp: '',
        hasExperience: 'yes',
        otherPlatforms: '',
    });

    const onNavigate = (screen: string) => {
        if (screen === 'home') navigation.navigate('MainTabs', { screen: 'Home' });
    };

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleCreateAgency = async () => {
        if (!formData.worldLiveId || !formData.country) {
            Alert.alert('Required', 'Please fill in WorldLive ID and Country');
            return;
        }

        try {
            setLoading(true);
            await agencyService.createAgency({
                name: `Agency ${formData.worldLiveId}`, // Default name or add name field
                description: formData.description,
                contactInfo: formData.whatsapp
            });
            Alert.alert('Success', 'Agency application submitted successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to submit application');
            console.error(error);
        } finally {
            setLoading(false);
        }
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
                <Text style={styles.headerTitle}>Create an Agency</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Form Fields */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>*Your WorldLive id</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="ID Number"
                        value={formData.worldLiveId}
                        onChangeText={(t) => updateField('worldLiveId', t)}
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>WorldLive Verification Code</Text>
                    <View style={styles.row}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginRight: 8 }]}
                            placeholder="Verification Code"
                            value={formData.verificationCode}
                            onChangeText={(t) => updateField('verificationCode', t)}
                        />
                        <TouchableOpacity style={styles.verifyBtn}>
                            <LinearGradient
                                colors={['#FF6B9D', '#C44569']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={StyleSheet.absoluteFill}
                            />
                            <Text style={styles.verifyBtnText}>Get</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Country</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Please enter Country"
                            value={formData.country}
                            onChangeText={(t) => updateField('country', t)}
                        />
                        <Ionicons name="chevron-down" size={20} color="gray" style={styles.inputIcon} />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Please Add"
                        value={formData.description}
                        onChangeText={(t) => updateField('description', t)}
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>WhatsApp</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Please fill in whatsApp with country code"
                            value={formData.whatsapp}
                            onChangeText={(t) => updateField('whatsapp', t)}
                        />
                        <Ionicons name="chevron-down" size={20} color="gray" style={styles.inputIcon} />
                    </View>
                </View>

                {/* Experience Card */}
                <LinearGradient
                    colors={['#E9D5FF', '#FCE7F3']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.expCard}
                >
                    <Text style={styles.expTitle}>Experience</Text>
                    <Text style={styles.expSub}>Add your experience</Text>

                    <View style={styles.radioGroup}>
                        <TouchableOpacity
                            style={styles.radioOption}
                            onPress={() => updateField('hasExperience', 'yes')}
                        >
                            <View style={styles.radioCircle}>
                                {formData.hasExperience === 'yes' && <View style={styles.radioDot} />}
                            </View>
                            <Text>Yes</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.radioOption}
                            onPress={() => updateField('hasExperience', 'no')}
                        >
                            <View style={styles.radioCircle}>
                                {formData.hasExperience === 'no' && <View style={styles.radioDot} />}
                            </View>
                            <Text>No</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Name of other Platforms:</Text>
                    <TextInput
                        style={styles.underlineInput}
                        placeholder="Please enter"
                        value={formData.otherPlatforms}
                        onChangeText={(t) => updateField('otherPlatforms', t)}
                    />

                    <Text style={[styles.label, { marginTop: 16 }]}>Proof of cooperation:(optional)</Text>
                    <TouchableOpacity style={styles.uploadBox}>
                        <Ionicons name="camera-outline" size={32} color="#6B7280" />
                    </TouchableOpacity>
                </LinearGradient>

                {/* Apply Button */}
                <TouchableOpacity
                    style={[styles.applyBtn, (loading || !formData.worldLiveId) && { opacity: 0.7 }]}
                    onPress={handleCreateAgency}
                    disabled={loading || !formData.worldLiveId.trim()}
                >
                    <LinearGradient
                        colors={['#FF6B9D', '#C44569']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.applyBtnText}>Apply to Create Agency</Text>
                    )}
                </TouchableOpacity>

                {/* Warm Tips */}
                <View style={styles.tipsCard}>
                    <Text style={styles.tipsTitle}>Warm Tips :</Text>
                    <Text style={styles.tipText}>1. Plz invite 5 valid hosts at least within a month after registration.</Text>
                    <Text style={styles.tipText}>2. Valid host: Live for over 2 hours daily at least on one day within a week.</Text>
                    <Text style={styles.tipText}>3. If active valid hosts is less than 5 in a month, platform holds the right to take follow-up action to the agency.</Text>
                </View>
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
    formGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        color: '#1F2937',
    },
    input: {
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 14,
    },
    row: {
        flexDirection: 'row',
    },
    verifyBtn: {
        borderRadius: 8,
        overflow: 'hidden',
        width: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    verifyBtnText: {
        color: 'white',
        fontWeight: 'bold',
    },
    inputWrapper: {
        position: 'relative',
    },
    inputIcon: {
        position: 'absolute',
        right: 12,
        top: 12,
    },
    expCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
    },
    expTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    expSub: {
        color: '#4B5563',
        marginBottom: 16,
    },
    radioGroup: {
        flexDirection: 'row',
        gap: 24,
        marginBottom: 16,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#9333EA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#9333EA',
    },
    underlineInput: {
        borderBottomWidth: 1,
        borderBottomColor: '#9CA3AF',
        paddingVertical: 8,
    },
    uploadBox: {
        width: 96,
        height: 96,
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    applyBtn: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
    },
    applyBtnText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    tipsCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
    },
    tipsTitle: {
        fontWeight: 'bold',
        marginBottom: 12,
        fontSize: 16,
    },
    tipText: {
        fontSize: 12,
        lineHeight: 18,
        marginBottom: 8,
        color: '#374151',
    },
});

export default CreateAgencyPage;
