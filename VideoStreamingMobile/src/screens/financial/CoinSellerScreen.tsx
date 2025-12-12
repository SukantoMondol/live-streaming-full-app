import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface CoinSellerScreenProps {
    navigation: any;
}

const CoinSellerScreen: React.FC<CoinSellerScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [formData, setFormData] = useState({
        name: '',
        verificationCode: '',
        country: '',
        phoneNumber: ''
    });

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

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
                <Text style={styles.headerTitle}>Coin Seller</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Form Fields */}
                <View style={styles.formSection}>
                    {/* Name */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Name"
                            placeholderTextColor="#6B7280"
                            value={formData.name}
                            onChangeText={t => updateField('name', t)}
                        />
                    </View>

                    {/* Verification Code */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>WorldLive Verification Code</Text>
                        <View style={styles.rowInput}>
                            <TextInput
                                style={[styles.input, { flex: 1, borderTopRightRadius: 0, borderBottomRightRadius: 0 }]}
                                placeholder="Verification Code"
                                placeholderTextColor="#6B7280"
                                value={formData.verificationCode}
                                onChangeText={t => updateField('verificationCode', t)}
                            />
                            <LinearGradient
                                colors={['#8B5CF6', '#3B82F6']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.getCodeBtn}
                            >
                                <Text style={styles.getCodeText}>Get</Text>
                            </LinearGradient>
                        </View>
                    </View>

                    {/* Country */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Country</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={[styles.input, { paddingRight: 40 }]}
                                placeholder="Please enter Coin selling area"
                                placeholderTextColor="#6B7280"
                                value={formData.country}
                                onChangeText={t => updateField('country', t)}
                            />
                            <Ionicons name="chevron-down" size={20} color="black" style={styles.inputIcon} />
                        </View>
                    </View>

                    {/* Phone Number */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Phone Number</Text>
                        <View style={styles.rowInput}>
                            <View style={styles.prefixBox}>
                                <Text style={styles.prefixText}>+92</Text>
                            </View>
                            <TextInput
                                style={[styles.input, { flex: 1, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }]}
                                placeholder="WhatsApp Number"
                                placeholderTextColor="#6B7280"
                                value={formData.phoneNumber}
                                onChangeText={t => updateField('phoneNumber', t)}
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>
                </View>

                {/* ID Information Section */}
                <View style={styles.idSection}>
                    <Text style={styles.label}>ID information</Text>
                    <Text style={styles.helperText}>Please upload valid document</Text>

                    <View style={styles.idGrid}>
                        <TouchableOpacity style={styles.idUploadBox}>
                            <View style={styles.navPlaceholder}>
                                <Ionicons name="image-outline" size={32} color="#6B7280" />
                            </View>
                            <Text style={styles.idLabel}>ID Card Front</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.idUploadBox}>
                            <View style={styles.navPlaceholder}>
                                <Ionicons name="image-outline" size={32} color="#6B7280" />
                            </View>
                            <Text style={styles.idLabel}>ID Card Back</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Apply Button */}
                <TouchableOpacity style={styles.applyBtn}>
                    <LinearGradient
                        colors={['#FF6B9D', '#87CEEB']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.gradientBtn}
                    >
                        <Text style={styles.applyText}>Apply</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Warm Tips */}
                <View style={styles.tipsSection}>
                    <Text style={styles.tipsTitle}>Warm Tips :</Text>
                    <View style={styles.tipRow}>
                        <Text style={styles.tipIndex}>1.</Text>
                        <Text style={styles.tipText}>Accept Driving Licensee</Text>
                    </View>
                    <View style={styles.tipRow}>
                        <Text style={styles.tipIndex}>2.</Text>
                        <Text style={styles.tipText}>Accept Govt ID</Text>
                    </View>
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
        color: 'black',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    formSection: {
        gap: 20,
        marginBottom: 30,
    },
    formGroup: {},
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: 'black',
        marginBottom: 8,
    },
    input: {
        height: 50,
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 14,
        color: 'black',
    },
    rowInput: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    getCodeBtn: {
        height: 50,
        justifyContent: 'center',
        paddingHorizontal: 24,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    getCodeText: {
        color: 'white',
        fontWeight: '600',
    },
    inputWrapper: {
        position: 'relative',
        justifyContent: 'center',
    },
    inputIcon: {
        position: 'absolute',
        right: 12,
    },
    prefixBox: {
        height: 50,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        paddingHorizontal: 12,
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    prefixText: {
        color: 'white',
        fontWeight: '600',
    },
    idSection: {
        marginBottom: 30,
    },
    helperText: {
        fontSize: 12,
        color: '#4B5563',
        marginBottom: 16,
    },
    idGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    idUploadBox: {
        flex: 1,
        alignItems: 'center',
    },
    navPlaceholder: {
        width: '100%',
        height: 100,
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    idLabel: {
        fontSize: 12,
        color: 'black',
    },
    applyBtn: {
        borderRadius: 12,
        overflow: 'hidden',
        height: 54,
        marginBottom: 30,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    gradientBtn: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    applyText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    tipsSection: {},
    tipsTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    tipRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 8,
    },
    tipIndex: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    tipText: {
        fontSize: 14,
        color: 'black',
    },
});

export default CoinSellerScreen;
