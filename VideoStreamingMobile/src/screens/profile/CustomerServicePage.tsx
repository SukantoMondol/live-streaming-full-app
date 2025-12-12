import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Image, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface CustomerServicePageProps {
    navigation: any;
}

const CustomerServicePage: React.FC<CustomerServicePageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [description, setDescription] = useState('');
    const [phone, setPhone] = useState('');
    const [gmail, setGmail] = useState('');

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E8F5E8', '#F0E8FF']}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Contact customer service</Text>
                <View style={{ width: 24 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.formContainer}>
                        {/* Problem Type */}
                        <Animated.View entering={FadeInUp.delay(100)} style={styles.formGroup}>
                            <Text style={styles.label}>Problem Type</Text>
                            <TouchableOpacity style={styles.pickerButton}>
                                <Text style={styles.placeholderText}>Please select the problem type</Text>
                                <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
                            </TouchableOpacity>
                        </Animated.View>

                        {/* Issue Description */}
                        <Animated.View entering={FadeInUp.delay(200)} style={styles.formGroup}>
                            <Text style={styles.label}>Please Describe your issue</Text>
                            <View style={styles.textAreaContainer}>
                                <TextInput
                                    style={styles.textArea}
                                    placeholder="Please Describe your issue....."
                                    placeholderTextColor="#9CA3AF"
                                    multiline
                                    value={description}
                                    onChangeText={setDescription}
                                    maxLength={250}
                                />
                                <Text style={styles.charCount}>{description.length}/250</Text>
                            </View>
                        </Animated.View>

                        {/* Upload Photo */}
                        <Animated.View entering={FadeInUp.delay(300)} style={styles.formGroup}>
                            <Text style={styles.label}>Upload photo</Text>
                            <TouchableOpacity style={styles.uploadBox}>
                                <Ionicons name="camera" size={40} color="#6B7280" />
                            </TouchableOpacity>
                            <Text style={styles.helperText}>Upload up to 5 photos, the size of each photo does not exceed 2MB</Text>
                        </Animated.View>

                        {/* Phone Input */}
                        <Animated.View entering={FadeInUp.delay(400)} style={styles.formGroup}>
                            <Text style={styles.label}>Phone</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Phone"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="phone-pad"
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </Animated.View>

                        {/* Gmail Input */}
                        <Animated.View entering={FadeInUp.delay(500)} style={styles.formGroup}>
                            <Text style={styles.label}>Gmail</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Gmail"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="email-address"
                                value={gmail}
                                onChangeText={setGmail}
                            />
                        </Animated.View>

                        {/* Submit Button */}
                        <Animated.View entering={FadeInUp.delay(600)}>
                            <TouchableOpacity style={styles.submitBtn}>
                                <LinearGradient
                                    colors={['#87CEEB', '#8B5CF6', '#EC4899']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientBtn}
                                >
                                    <Text style={styles.submitBtnText}>Submit</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </Animated.View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    formContainer: {
        gap: 20,
    },
    formGroup: {
        marginBottom: 0,
    },
    label: {
        color: '#1F2937',
        fontWeight: '600',
        marginBottom: 8,
        fontSize: 14,
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    placeholderText: {
        color: '#9CA3AF',
        fontSize: 14,
    },
    textAreaContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        height: 120,
    },
    textArea: {
        flex: 1,
        color: '#1F2937',
        fontSize: 14,
        textAlignVertical: 'top',
    },
    charCount: {
        textAlign: 'right',
        color: '#9CA3AF',
        fontSize: 12,
    },
    uploadBox: {
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    helperText: {
        color: '#4B5563',
        fontSize: 12,
    },
    input: {
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        color: '#1F2937',
        fontSize: 14,
    },
    submitBtn: {
        marginTop: 20,
        borderRadius: 12,
        overflow: 'hidden',
        height: 50,
    },
    gradientBtn: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default CustomerServicePage;
