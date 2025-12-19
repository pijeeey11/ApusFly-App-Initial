import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function OperatorChatScreen({ navigation, route }) {
    const { operator } = route.params;

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        {
            id: '1',
            text: 'Hi! the drone is near the loc',
            sender: 'operator',
            time: '3:44 PM',
        },
        {
            id: '2',
            text: 'Ok po Sir! Ty!',
            sender: 'user',
            time: '3:44 PM',
        },
    ]);

    const handleSend = () => {
        if (!message.trim()) return;

        const newMessage = {
            id: Date.now().toString(),
            text: message,
            sender: 'user',
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
        };

        setMessages([...messages, newMessage]);
        setMessage('');
    };

    const handleCall = () => {
        alert(`Calling ${operator.operatorName}...`);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E0F7FA', '#81D4FA', '#29B6F6']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back-circle-outline" size={32} color="#000" />
                    </TouchableOpacity>
                    <View style={styles.headerCenter}>
                        <MaterialCommunityIcons name="quadcopter" size={40} color="#00C853" />
                        <Text style={styles.appName}>ApusFly</Text>
                    </View>
                    <View style={{ width: 32 }} />
                </View>

                {/* Operator Info Card */}
                <View style={styles.operatorCard}>
                    <View style={styles.operatorInfo}>
                        <View style={styles.avatarContainer}>
                            <MaterialCommunityIcons
                                name="account-circle"
                                size={50}
                                color="#29B6F6"
                            />
                        </View>
                        <View style={styles.operatorDetails}>
                            <Text style={styles.operatorName}>{operator.operatorName}</Text>
                            <View style={styles.statusContainer}>
                                <View style={styles.statusDot} />
                                <Text style={styles.statusText}>Available</Text>
                            </View>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.callButton} onPress={handleCall}>
                        <Ionicons name="call" size={20} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Expiry Notice */}
                <View style={styles.expiryNotice}>
                    <Ionicons name="time-outline" size={16} color="#666" />
                    <Text style={styles.expiryText}>Chat history closes in 24 hours</Text>
                </View>

                {/* Messages */}
                <KeyboardAvoidingView
                    style={styles.chatContainer}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                >
                    <ScrollView
                        style={styles.messagesContainer}
                        contentContainerStyle={styles.messagesContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {messages.map((msg) => (
                            <View
                                key={msg.id}
                                style={[
                                    styles.messageBubble,
                                    msg.sender === 'user' ? styles.userMessage : styles.operatorMessage
                                ]}
                            >
                                <Text style={[
                                    styles.messageText,
                                    msg.sender === 'user' ? styles.userMessageText : styles.operatorMessageText
                                ]}>
                                    {msg.text}
                                </Text>
                                <Text style={[
                                    styles.messageTime,
                                    msg.sender === 'user' ? styles.userMessageTime : styles.operatorMessageTime
                                ]}>
                                    {msg.time}
                                </Text>
                            </View>
                        ))}
                    </ScrollView>

                    {/* Input Area */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={message}
                            onChangeText={setMessage}
                            placeholder="Type Your Message"
                            placeholderTextColor="#999"
                            multiline
                        />
                        <TouchableOpacity
                            style={styles.sendButton}
                            onPress={handleSend}
                        >
                            <Ionicons name="send" size={20} color="#29B6F6" />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
    },
    headerCenter: {
        alignItems: 'center',
    },
    appName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginTop: 4,
    },
    operatorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 10,
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    operatorInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatarContainer: {
        marginRight: 12,
    },
    operatorDetails: {
        flex: 1,
    },
    operatorName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#00C853',
        marginRight: 6,
    },
    statusText: {
        fontSize: 14,
        color: '#00C853',
        fontWeight: '600',
    },
    callButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    chatContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: 20,
        paddingBottom: 10,
    },
    messageBubble: {
        maxWidth: '75%',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },
    userMessage: {
        alignSelf: 'flex-end',
        backgroundColor: '#00C853',
        borderBottomRightRadius: 4,
    },
    operatorMessage: {
        alignSelf: 'flex-start',
        backgroundColor: '#E0E0E0',
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
        marginBottom: 4,
    },
    userMessageText: {
        color: '#fff',
    },
    operatorMessageText: {
        color: '#333',
    },
    messageTime: {
        fontSize: 11,
        alignSelf: 'flex-end',
    },
    userMessageTime: {
        color: 'rgba(255, 255, 255, 0.8)',
    },
    operatorMessageTime: {
        color: '#666',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        backgroundColor: '#fff',
    },
    input: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 12,
        fontSize: 16,
        color: '#000',
        maxHeight: 100,
        marginRight: 12,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    expiryNotice: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginHorizontal: 20,
        marginBottom: 10,
        borderRadius: 8,
    },
    expiryText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 6,
        fontStyle: 'italic',
    },
});
