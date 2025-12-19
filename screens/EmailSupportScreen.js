import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function EmailSupportScreen({ navigation }) {
    const handleSendEmail = () => {
        Linking.openURL('mailto:support@apusfly.com?subject=Support Request');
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

                {/* Content Card */}
                <View style={styles.card}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.title}>Email Us</Text>
                        <Text style={styles.subtitle}>
                            Prefer to contact us via email? Reach out to us at support@apusfly.com and our team will respond within 24 hours.
                        </Text>

                        <View style={styles.iconContainer}>
                            <Ionicons name="mail-open" size={80} color="#00C853" />
                        </View>

                        <View style={styles.form}>
                            <TextInput
                                style={styles.input}
                                placeholder="Name"
                                placeholderTextColor="#999"
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="Your Email"
                                placeholderTextColor="#999"
                                keyboardType="email-address"
                            />
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                placeholder="Message..."
                                placeholderTextColor="#999"
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                            />
                        </View>

                        <TouchableOpacity style={styles.sendButton} onPress={handleSendEmail}>
                            <Text style={styles.sendButtonText}>Send Email</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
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

    card: {
        flex: 1,
        backgroundColor: '#fff',
        margin: 20,
        borderRadius: 20,
        padding: 24,
    },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
    subtitle: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 30, lineHeight: 20 },
    iconContainer: { alignItems: 'center', marginBottom: 30 },
    form: { gap: 16, marginBottom: 30 },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 14,
        fontSize: 14,
    },
    textArea: {
        height: 120,
    },
    sendButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    sendButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
