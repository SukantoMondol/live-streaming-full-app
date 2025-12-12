import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image, Dimensions, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp } from 'react-native-reanimated';
import messageService, { Message } from '../../services/message.service';
import authService from '../../services/auth.service';

const { width } = Dimensions.get('window');

interface ChatScreenProps {
  navigation: any;
  route: any;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  const partnerId = route.params?.partnerId || '';
  const partnerName = route.params?.partnerName || 'User';

  useEffect(() => {
    loadMessages();
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    const user = await authService.getCurrentUser();
    if (user) {
      setCurrentUserId(user.id);
    }
  };

  const loadMessages = async () => {
    try {
      setLoading(true);
      if (partnerId) {
        const conversation = await messageService.getConversation(partnerId);
        setMessages(conversation.messages);

        // Mark as read
        await messageService.markConversationAsRead(partnerId);
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    const messageText = message.trim();
    setMessage('');

    try {
      const newMessage = await messageService.sendMessage(partnerId, messageText);
      setMessages(prev => [...prev, newMessage]);

      // Scroll to bottom
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to send message');
      setMessage(messageText); // Restore message on error
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <LinearGradient
        colors={['#E0F7FA', '#E1BEE7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{partnerName}</Text>
          <Text style={styles.headerStatus}>Active now</Text>
        </View>

        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="information-circle-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {loading ? (
          <Text style={{ textAlign: 'center', color: '#666', marginTop: 20 }}>Loading messages...</Text>
        ) : messages.length === 0 ? (
          <Text style={{ textAlign: 'center', color: '#666', marginTop: 20 }}>No messages yet. Start the conversation!</Text>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderId === currentUserId;
            return (
              <Animated.View
                entering={FadeInUp.delay(index * 50).duration(300)}
                key={msg.id}
                style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowOther]}
              >
                {!isMe && (
                  <View style={styles.avatarSmall}>
                    <Text style={{ fontSize: 16 }}>👤</Text>
                  </View>
                )}

                <View style={[
                  styles.messageBubble,
                  isMe ? styles.bubbleMe : styles.bubbleOther,
                ]}>
                  <Text style={[styles.messageText, isMe ? styles.textMe : styles.textOther]}>
                    {msg.content}
                  </Text>
                  <Text style={[styles.timeText, isMe ? styles.timeMe : styles.timeOther]}>
                    {formatTime(msg.createdAt)}
                  </Text>
                </View>

                {isMe && (
                  <View style={styles.avatarSmall}>
                    <Text style={{ fontSize: 16 }}>😊</Text>
                  </View>
                )}
              </Animated.View>
            );
          })
        )}
      </ScrollView>

      {/* Input Area */}
      <BlurView intensity={80} tint="light" style={[styles.inputContainer, { paddingBottom: insets.bottom + 10 }]}>
        <View style={styles.iconsRow}>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialCommunityIcons name="view-grid-outline" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="camera-outline" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="image-outline" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="mic-outline" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.textInputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Message"
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={500}
          />
          <TouchableOpacity style={styles.smileBtn}>
            <FontAwesome5 name="smile" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.sendBtn, message.trim() && styles.sendBtnActive]}
          onPress={handleSend}
          disabled={!message.trim()}
        >
          <Ionicons name="paper-plane" size={24} color={message.trim() ? "#9333EA" : "#666"} />
        </TouchableOpacity>

      </BlurView>

    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  headerBtn: {
    padding: 8,
  },
  headerInfo: {
    alignItems: 'center',
  },
  headerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerStatus: {
    fontSize: 12,
    color: '#666',
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    paddingTop: 10,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  messageRowMe: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    maxWidth: '85%',
  },
  messageRowOther: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    maxWidth: '85%',
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginHorizontal: 8,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '100%',
  },
  bubbleMe: {
    backgroundColor: '#9333EA',
    borderBottomRightRadius: 2,
  },
  bubbleOther: {
    backgroundColor: '#E5E7EB',
    borderBottomLeftRadius: 2,
  },
  textMe: {
    color: 'white',
    fontSize: 14,
  },
  textOther: {
    color: '#1F2937',
    fontSize: 14,
  },
  messageText: {
    lineHeight: 20,
  },
  timeText: {
    fontSize: 10,
    marginTop: 4,
  },
  timeMe: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right',
  },
  timeOther: {
    color: '#9CA3AF',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(0,0,0,0.1)',
    gap: 8,
  },
  iconsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  iconBtn: {
    padding: 8,
  },
  textInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 12,
    minHeight: 40,
    maxHeight: 100,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingVertical: 8,
  },
  smileBtn: {
    padding: 4,
  },
  sendBtn: {
    padding: 8,
  },
  sendBtnActive: {
    backgroundColor: 'rgba(147, 51, 234, 0.1)',
    borderRadius: 20,
  },
});

export default ChatScreen;
