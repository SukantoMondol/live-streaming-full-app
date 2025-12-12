import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

interface SplashScreenProps {
    navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [agreed, setAgreed] = useState(false);

    const checkAuth = async () => {
        try {
            const token = await AsyncStorage.getItem('auth_token');
            if (token) {
                navigation.replace('MainTabs');
            }
            // If no token, stay on Splash (Landing) screen to let user choose login method
        } catch (error) {
            console.error('Auth check failed', error);
        }
    };


    React.useEffect(() => {
        // Add a delay or check immediately
        setTimeout(checkAuth, 1500);
    }, []);

    const onNext = () => {
        // Navigate to "Choose Account" screen as per design (Screen 01)
        navigation.navigate('ChooseAccount');
    };

    const onMoreLogin = () => {
        navigation.navigate('MoreLogin');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#9055FA', '#ED7FF0', '#FFA475']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.contentContainer}>
                {/* Logo Section */}
                <Animated.View entering={FadeIn.delay(200).duration(800)} style={styles.logoContainer}>
                    {/* Using placeholder text or image if asset missing */}
                    <Image
                        source={require('../../../assets/world live.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </Animated.View>

                {/* Buttons Section */}
                <Animated.View entering={FadeIn.delay(600).duration(800)} style={styles.actionsContainer}>
                    {/* Google Login */}
                    <TouchableOpacity style={styles.googleButton} onPress={onNext}>
                        <View style={styles.googleIconBg}>
                            <Text style={styles.googleIconText}>G</Text>
                        </View>
                        <Text style={styles.googleButtonText}>Continue with Google</Text>
                    </TouchableOpacity>

                    {/* More Login Divider */}
                    <View style={styles.dividerRow}>
                        <View style={styles.divider} />
                        <Text style={styles.dividerText}>More Login Methods</Text>
                        <View style={styles.divider} />
                    </View>

                    {/* Social Icons */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialBtn} onPress={onMoreLogin}>
                            <Image source={require('../../../assets/Group 1000001674.png')} style={styles.socialIcon} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialBtn} onPress={onMoreLogin}>
                            <Image source={require('../../../assets/Group 1000002316.png')} style={styles.socialIcon} />
                        </TouchableOpacity>
                    </View>

                    {/* Terms Checkbox */}
                    <TouchableOpacity style={styles.termsContainer} onPress={() => setAgreed(!agreed)}>
                        <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                            {agreed && <Ionicons name="checkmark" size={12} color="white" />}
                        </View>
                        <Text style={styles.termsText}>
                            By using WorldLive you agree to the{' '}
                            <Text style={styles.linkText}>WorldLive Terms of Services</Text>
                            {' '}And{' '}
                            <Text style={styles.linkText}>Privacy Policy</Text>
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    logoContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 200,
        height: 120,
    },
    actionsContainer: {
        width: '100%',
        alignItems: 'center',
    },
    googleButton: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    googleIconBg: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#3B82F6', // Mock color
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    googleIconText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    googleButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
        width: '100%',
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    dividerText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    socialRow: {
        flexDirection: 'row',
        gap: 24,
        marginBottom: 32,
    },
    socialBtn: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    socialIcon: {
        width: 44,
        height: 44,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: 10,
    },
    checkbox: {
        width: 16,
        height: 16,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#9333EA',
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
        marginRight: 8,
    },
    checkboxChecked: {
        backgroundColor: '#9333EA',
        borderColor: '#9333EA',
    },
    termsText: {
        flex: 1,
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 18,
        textAlign: 'center',
    },
    linkText: {
        textDecorationLine: 'underline',
        color: 'white',
    }
});

export default SplashScreen;
