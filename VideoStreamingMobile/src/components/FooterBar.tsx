import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Image, Platform } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient as ExpoLinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const { width } = Dimensions.get('window');
const HEIGHT = 80;
const WAVE_HEIGHT = 20;

// Update to allow any props since we ignore them but Navigator passes them
interface FooterBarProps extends Partial<BottomTabBarProps> {
    onNavigate?: (screen: string) => void;
}


const FooterBar: React.FC<any> = (props) => {
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();


    // Scale the SVG path to screen width if needed, or keeping it strictly relative
    // This path mimics the web version's wave: 0-0 -> 140-0 -> curve down -> curve up -> end
    // Simplified for RN responsiveness

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            {/* Background Wave */}
            <View style={styles.backgroundContainer}>
                <Svg
                    width={width}
                    height={HEIGHT}
                    viewBox={`0 0 ${width} 80`}
                    style={StyleSheet.absoluteFill}
                >
                    <Defs>
                        <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                            <Stop offset="0" stopColor="#8EE6E1" stopOpacity="0.18" />
                            <Stop offset="0.5" stopColor="#8F7AF6" stopOpacity="0.18" />
                            <Stop offset="1" stopColor="#FF9BAA" stopOpacity="0.18" />
                        </LinearGradient>
                    </Defs>
                    <Path
                        d={`
                        M0 20
                        L${width * 0.35} 20
                        C${width * 0.4} 20 ${width * 0.43} 38 ${width * 0.5} 38
                        C${width * 0.57} 38 ${width * 0.6} 20 ${width * 0.65} 20
                        L${width} 20
                        L${width} 80
                        L0 80
                        Z
                    `}
                        fill="url(#grad)"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                    />
                </Svg>
            </View>

            {/* Icons Container */}
            <View style={styles.iconsContainer}>
                {/* Broadcast */}
                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => navigation.navigate('RandomVideoCall')}
                >
                    <MaterialCommunityIcons name="broadcast" size={24} color="#8E5BFF" />
                </TouchableOpacity>

                {/* Planet/Moments */}
                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => navigation.navigate('Moments')}
                >
                    <Ionicons name="planet-outline" size={24} color="#8E5BFF" />
                </TouchableOpacity>

                {/* Center Parrot Button */}
                <View style={styles.centerButtonContainer}>
                    <TouchableOpacity
                        style={styles.parrotButton}
                        onPress={() => navigation.navigate('Parrot')}
                    >
                        <Image
                            source={require('../../assets/thamble.png')}
                            style={styles.parrotImage}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                {/* Chat */}
                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => navigation.navigate('Messages')}
                >
                    <Ionicons name="chatbubble-ellipses-outline" size={24} color="#A67FFE" />
                </TouchableOpacity>

                {/* Profile */}
                <TouchableOpacity
                    style={styles.profileButtonContainer}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <ExpoLinearGradient
                        colors={['#9B63FF', '#7A57F6']}
                        style={styles.profileButton}
                    >
                        <Ionicons name="person" size={20} color="#fff" />
                    </ExpoLinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: HEIGHT,
        justifyContent: 'flex-end',
        backgroundColor: 'transparent',
    },
    backgroundContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    iconsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 10,
        paddingHorizontal: 10,
        height: 60,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    centerButtonContainer: {
        width: 60,
        alignItems: 'center',
        zIndex: 10,
        marginTop: -40, // Push up
    },
    parrotButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.19)',
        borderWidth: 1,
        borderColor: '#85F99F',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    parrotImage: {
        width: 40,
        height: 40,
    },
    profileButtonContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: '#fff',
        overflow: 'hidden',
    },
    profileButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default FooterBar;
