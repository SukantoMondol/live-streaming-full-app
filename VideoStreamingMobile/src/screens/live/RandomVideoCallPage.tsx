import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, StatusBar, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
} from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import liveService from '../../services/live.service';

const { width } = Dimensions.get('window');

interface RandomVideoCallPageProps {
    navigation: any;
}

const RandomVideoCallPage: React.FC<RandomVideoCallPageProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const scale = useSharedValue(1);

    useEffect(() => {
        // Simple breathing animation for the button
        scale.value = withRepeat(
            withSequence(
                withTiming(1.1, { duration: 1000 }),
                withTiming(1, { duration: 1000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handleStartCall = async () => {
        try {
            const userStr = await AsyncStorage.getItem('user');
            if (userStr) {
                const user = JSON.parse(userStr);
                const stream = await liveService.startStream(
                    user.id || '1001',
                    `Random Call by ${user.nickname || 'User'}`,
                    'VIDEO'
                );
                navigation.navigate('LiveStreaming', { stream });
            } else {
                Alert.alert('Error', 'Please login first');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to start call');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
                style={StyleSheet.absoluteFill}
            />

            {/* Back Button */}
            <TouchableOpacity
                style={[styles.backButton, { top: insets.top + 10 }]}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>

            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="people-circle-outline" size={120} color="white" />
                    <Text style={styles.title}>Random Video Match</Text>
                    <Text style={styles.subtitle}>Meet new people instantly!</Text>
                </View>

                <Animated.View style={[styles.callButtonContainer, animatedStyle]}>
                    <TouchableOpacity onPress={handleStartCall} activeOpacity={0.8}>
                        <LinearGradient
                            colors={['#FFD700', '#FFA500']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.callButton}
                        >
                            <Ionicons name="videocam" size={32} color="white" />
                            <Text style={styles.callButtonText}>Start Matching</Text>
                        </LinearGradient>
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
    backButton: {
        position: 'absolute',
        left: 20,
        zIndex: 10,
        padding: 8,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 20,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 10,
    },
    callButtonContainer: {
        width: width * 0.7,
        height: 60,
        borderRadius: 30,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    callButton: {
        width: '100%',
        height: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    callButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default RandomVideoCallPage;
