import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import FooterBar from '../../components/FooterBar';
import userService from '../../services/user.service';

interface FeedbackScreenProps {
    navigation: any;
}

const FeedbackScreen: React.FC<FeedbackScreenProps> = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [text, setText] = useState('');

    const handleSubmit = async () => {
        if (!text.trim()) {
            Alert.alert('Error', 'Please enter your feedback first.');
            return;
        }

        try {
            await userService.submitFeedback(text);
            Alert.alert('Thanks', 'Your feedback has been received!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to submit feedback. Please try again.');
        }
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Feedback</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Tell us what you think</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Type your feedback here..."
                    multiline
                    numberOfLines={6}
                    textAlignVertical="top"
                    value={text}
                    onChangeText={setText}
                />
                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitText}>Submit</Text>
                </TouchableOpacity>
            </ScrollView>
            <FooterBar />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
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
        padding: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#374151',
        marginBottom: 12,
    },
    input: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        minHeight: 150,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 24,
    },
    submitButton: {
        backgroundColor: '#A855F7',
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: 'center',
    },
    submitText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default FeedbackScreen;
