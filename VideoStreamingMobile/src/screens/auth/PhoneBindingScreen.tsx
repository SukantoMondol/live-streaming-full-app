import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';
import authService from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface PhoneBindingScreenProps {
    navigation: any;
}

const PhoneBindingScreen: React.FC<PhoneBindingScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendOTP = async () => {
        if (!phoneNumber || phoneNumber.length < 10) {
            Alert.alert('Error', 'Please enter a valid phone number');
            return;
        }

        setLoading(true);
        try {
            const response = await authService.sendOTP(phoneNumber);
            Alert.alert('Success', `OTP sent successfully! Code: ${response.otp}`, [
                {
                    text: 'OK',
                    onPress: () => navigation.navigate('Verify', { phone: phoneNumber }),
                },
            ]);
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
                {/* Top Illustration Section */}
                <View style={styles.topSection}>
                    <LinearGradient
                        colors={['#1a0b2e', '#16213e', '#0f3460']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />

                    {/* Decorative Elements */}
                    <View style={[styles.bubble, { top: 40, left: 40, width: 12, height: 12, opacity: 0.6 }]} />
                    <View style={[styles.bubble, { top: 80, right: 60, width: 8, height: 8, backgroundColor: '#93C5FD', opacity: 0.4 }]} />
                    <View style={[styles.bubble, { bottom: 80, left: 30, width: 8, height: 8, backgroundColor: 'white', opacity: 0.5 }]} />

                    {/* Main Icon (Placeholder) */}
                    <View style={styles.iconContainer}>
                        <Ionicons name="shield-checkmark" size={120} color="#FACC15" style={{ opacity: 0.8 }} />
                    </View>

                    {/* Back Button */}
                    <TouchableOpacity
                        style={[styles.backButton, { top: insets.top + 10 }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="chevron-back" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Bottom Form Section */}
                <LinearGradient
                    colors={['#F0E8FF', '#E8F5E8']}
                    style={styles.bottomSection}
                >
                    <Animated.View entering={FadeInUp.delay(200).duration(500)}>
                        <Text style={styles.title}>Bind a Phone</Text>

                        <View style={styles.inputContainer}>
                            <View style={styles.countryCode}>
                                <Text style={styles.countryText}>+1</Text>
                                <Ionicons name="caret-down" size={12} color="#6B7280" style={{ marginLeft: 4 }} />
                            </View>
                            <View style={styles.verticalDivider} />
                            <TextInput
                                style={styles.input}
                                placeholder="Please enter your phone nu..."
                                placeholderTextColor="#9CA3AF"
                                keyboardType="phone-pad"
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                                editable={!loading}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.nextButton}
                            onPress={handleSendOTP}
                            disabled={loading}
                        >
                            <LinearGradient
                                colors={['#8B5CF6', '#87CEEB']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.nextGradient}
                            >
                                {loading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text style={styles.nextText}>Next</Text>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        <View style={styles.termsContainer}>
                            <Text style={styles.termsText}>
                                By using Worldlive, you agree to the{' '}
                                <Text style={styles.link}>Terms Of Services</Text>
                                {' '}And{' '}
                                <Text style={styles.link}>Privacy Policy</Text>
                            </Text>
                        </View>

                    </Animated.View>
                </LinearGradient>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: '100%',
    },
    topSection: {
        height: '50%',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    bubble: {
        position: 'absolute',
        backgroundColor: 'white',
        borderRadius: 10,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    backButton: {
        position: 'absolute',
        left: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        // alignItems: 'center', 
    },
    bottomSection: {
        flex: 1,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -32,
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginBottom: 32,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    countryText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
    },
    verticalDivider: {
        width: 1,
        height: 24,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 16,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: 'black',
    },
    nextButton: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 24,
    },
    nextGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nextText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    termsContainer: {
        alignItems: 'center',
    },
    termsText: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 18,
    },
    link: {
        color: '#2563EB',
        textDecorationLine: 'underline',
    },
});

export default PhoneBindingScreen;
