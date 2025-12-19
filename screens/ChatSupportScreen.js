import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ChatSupportScreen({ navigation }) {
    const [chatStarted, setChatStarted] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! what seems to be the problem?", sender: 'agent', time: '3:42 PM' },
        { id: 2, text: "Ok na po pala Sir! Ty!", sender: 'user', time: '3:44 PM' }
    ]);

    const handleSend = () => {
        if (message.trim()) {
            setMessages([...messages, {
                id: Date.now(),
                text: message,
                sender: 'user',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            setMessage('');
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#B3E5FC', '#81D4FA', '#4FC3F7']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>

                    <View style={styles.logoContainer}>
                        <MaterialCommunityIcons name="quadcopter" size={24} color="#2C3E50" />
                        <Text style={styles.logoText}>ApusFly</Text>
                    </View>
                    <View style={{ width: 28 }} />
                </View>

                {/* Content */}
                {!chatStarted ? (
                    <View style={styles.startCard}>
                        <Text style={styles.startTitle}>Chat with Support</Text>
                        <Text style={styles.startSubtitle}>Start a conversation with our ApusFly Support Team.</Text>
                        <Text style={styles.startDesc}>
                            Our agents are available to assist you with bookings, payments, or account-related questions.
                        </Text>

                        <View style={styles.iconContainer}>
                            <View style={styles.chatIconCircle}>
                                <Ionicons name="chatbubbles" size={50} color="#fff" />
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={() => setChatStarted(true)}
                        >
                            <Text style={styles.startButtonText}>Start Chat</Text>
                        </TouchableOpacity>

                        <Text style={styles.responseTime}>Typical Response Time: Under 5 mins</Text>
                    </View>
                ) : (
                    <View style={styles.chatCard}>
                        <View style={styles.chatHeader}>
                            <Text style={styles.chatTitle}>Chat with Support</Text>
                            <View style={styles.agentInfo}>
                                <View style={styles.avatarCircle}>
                                    <Image
                                        source={require('../assets/icon.png')} // Fallback if no avatar
                                        style={styles.avatar}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.agentName}>ApusFly CS</Text>
                                    <View style={styles.statusContainer}>
                                        <View style={styles.statusDot} />
                                        <Text style={styles.statusText}>Available</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <ScrollView style={styles.messagesList} contentContainerStyle={{ padding: 16 }}>
                            {messages.map((msg) => (
                                <View
                                    key={msg.id}
                                    style={[
                                        styles.messageBubble,
                                        msg.sender === 'user' ? styles.userBubble : styles.agentBubble
                                    ]}
                                >
                                    <Text style={[
                                        styles.messageText,
                                        msg.sender === 'user' ? styles.userMessageText : styles.agentMessageText
                                    ]}>
                                        {msg.text}
                                    </Text>
                                    <Text style={[
                                        styles.messageTime,
                                        msg.sender === 'user' ? styles.userMessageTime : styles.agentMessageTime
                                    ]}>
                                        {msg.time}
                                    </Text>
                                </View>
                            ))}
                        </ScrollView>

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Type Your Message"
                                value={message}
                                onChangeText={setMessage}
                            />
                            <TouchableOpacity onPress={handleSend}>
                                <Ionicons name="send" size={24} color="#000" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
    safeArea: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },

    // Start Screen Styles
    startCard: {
        flex: 1,
        backgroundColor: '#fff',
        margin: 20,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    startTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
    startSubtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20 },
    startDesc: { fontSize: 13, color: '#888', textAlign: 'center', marginBottom: 30, lineHeight: 20 },
    iconContainer: { marginBottom: 40 },
    chatIconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#00C853',
        justifyContent: 'center',
        alignItems: 'center',
    },
    startButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 10,
        width: '100%',
        marginBottom: 16,
    },
    startButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
    responseTime: { fontSize: 12, color: '#999' },

    // Chat Screen Styles
    chatCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
    },
    chatHeader: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    chatTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
    agentInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        padding: 12,
        borderRadius: 12,
    },
    avatarCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ddd',
        marginRight: 12,
        overflow: 'hidden',
    },
    avatar: { width: '100%', height: '100%' },
    agentName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    statusContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00C853', marginRight: 6 },
    statusText: { fontSize: 12, color: '#666' },

    messagesList: { flex: 1 },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },
    agentBubble: {
        backgroundColor: '#9E9E9E',
        alignSelf: 'flex-start',
        borderTopLeftRadius: 4,
    },
    userBubble: {
        backgroundColor: '#C8E6C9', // Light green
        alignSelf: 'flex-end',
        borderBottomRightRadius: 4,
    },
    messageText: { fontSize: 14, marginBottom: 4 },
    userMessageText: { color: '#000' },
    agentMessageText: { color: '#fff' },
    messageTime: { fontSize: 10, alignSelf: 'flex-end' },
    userMessageTime: { color: '#666' },
    agentMessageTime: { color: '#ddd' },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    input: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginRight: 12,
        fontSize: 14,
    },
});
