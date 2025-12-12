import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'; // You might need to install this: npx expo install @react-native-picker/picker, or use a custom modal for simplicity if package install is restricted. I'll use a custom simplified dropdown to avoid package dependency issues if not installed.

interface CallManagementScreenProps {
    navigation: any;
}

const CallManagementScreen: React.FC<CallManagementScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [privateCallOn, setPrivateCallOn] = useState(true);
    const [randomCallOn, setRandomCallOn] = useState(false);
    const [selectedPrice, setSelectedPrice] = useState('1000');
    const [showPricePicker, setShowPricePicker] = useState(false); // For custom simple dropdown

    const priceOptions = [
        { value: '1000', label: '1000/min' },
        { value: '2000', label: '2000/min' },
        { value: '3000', label: '3000/min' },
        { value: '5000', label: '5000/min' },
    ];

    const unlockPrices = [
        { level: 'Lv1 - Lv3', price: '2000/min' },
        { level: 'Lv4', price: '3500/min' },
        { level: 'Lv5', price: '4500/min' },
        { level: 'Lv6', price: '6000/min' },
        { level: 'Lv7', price: '7000/min' },
        { level: 'Lv8', price: '8000/min' },
        { level: 'Lv9-Lv20', price: '12000/min' },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#D4F4DD', '#E8D5FF']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
            />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Call Management</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Diamond Balance Display */}
                <View style={styles.diamondDisplay}>
                    <View style={styles.diamondIconWrapper}>
                        <Ionicons name="diamond" size={100} color="#3B82F6" />
                        <View style={styles.balanceBadge}>
                            <Text style={styles.balanceText}>1500</Text>
                        </View>
                    </View>
                </View>

                {/* Call Type Toggles */}
                <View style={styles.card}>
                    <View style={styles.toggleRow}>
                        <Text style={styles.toggleLabel}>Private call</Text>
                        <Switch
                            trackColor={{ false: "#D1D5DB", true: "#4ADE80" }}
                            thumbColor={privateCallOn ? "#FFFFFF" : "#FFFFFF"}
                            ios_backgroundColor="#D1D5DB"
                            onValueChange={() => setPrivateCallOn(previousState => !previousState)}
                            value={privateCallOn}
                        />
                    </View>
                    <View style={[styles.toggleRow, { marginTop: 16 }]}>
                        <Text style={styles.toggleLabel}>Random call</Text>
                        <Switch
                            trackColor={{ false: "#D1D5DB", true: "#4ADE80" }}
                            thumbColor={randomCallOn ? "#FFFFFF" : "#FFFFFF"}
                            ios_backgroundColor="#D1D5DB"
                            onValueChange={() => setRandomCallOn(previousState => !previousState)}
                            value={randomCallOn}
                        />
                    </View>
                </View>

                {/* Set Your Price Section */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Set Your price</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Set a Diamond</Text>

                        {/* Custom Dropdown Trigger */}
                        <TouchableOpacity
                            style={styles.dropdownTrigger}
                            onPress={() => setShowPricePicker(!showPricePicker)}
                        >
                            <Text style={styles.dropdownText}>💎 {priceOptions.find(p => p.value === selectedPrice)?.label}</Text>
                            <Ionicons name="chevron-down" size={16} color="gray" />
                        </TouchableOpacity>
                    </View>

                    {/* Custom Dropdown Options */}
                    {showPricePicker && (
                        <View style={styles.dropdownOptions}>
                            {priceOptions.map((option) => (
                                <TouchableOpacity
                                    key={option.value}
                                    style={styles.optionItem}
                                    onPress={() => {
                                        setSelectedPrice(option.value);
                                        setShowPricePicker(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>💎 {option.label}</Text>
                                    {selectedPrice === option.value && <Ionicons name="checkmark" size={16} color="#3B82F6" />}
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    <Text style={styles.helperText}>Average earn coin set per min in video calls.</Text>
                </View>

                {/* Unlock New Price Section */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Unlock New Price</Text>

                    <View>
                        {unlockPrices.map((item, index) => (
                            <View key={index} style={[
                                styles.unlockRow,
                                index !== unlockPrices.length - 1 && styles.borderBottom
                            ]}>
                                <Text style={styles.unlockLevel}>{item.level}</Text>
                                <Text style={styles.unlockPrice}>💎 {item.price}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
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
        flex: 1,
        paddingHorizontal: 20,
    },
    diamondDisplay: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    diamondIconWrapper: {
        position: 'relative',
        alignItems: 'center',
    },
    balanceBadge: {
        position: 'absolute',
        bottom: -10,
        backgroundColor: '#2563EB',
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderRadius: 20,
    },
    balanceText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    card: {
        backgroundColor: '#EBF4FF', // blue-100ish
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
    },
    toggleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    toggleLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: 'black',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginBottom: 16,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    priceLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: 'black',
    },
    dropdownTrigger: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minWidth: 140,
        justifyContent: 'space-between',
    },
    dropdownText: {
        fontSize: 14,
        color: 'black',
    },
    dropdownOptions: {
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginTop: 4,
        marginBottom: 12,
        overflow: 'hidden',
    },
    optionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    optionText: {
        color: 'black',
        fontSize: 14,
    },
    helperText: {
        color: '#4B5563',
        fontSize: 12,
        textAlign: 'center',
    },
    unlockRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#BFDBFE', // blue-200
    },
    unlockLevel: {
        fontSize: 14,
        fontWeight: '500',
        color: 'black',
    },
    unlockPrice: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2563EB',
    },
});

export default CallManagementScreen;
