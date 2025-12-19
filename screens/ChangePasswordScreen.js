import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ChangePasswordScreen({ navigation }) {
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

                {/* Title */}
                <Text style={styles.screenTitle}>Security & Privacy</Text>

                {/* Content Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Change Password</Text>

                    <Text style={styles.description}>
                        Verify your phone number to change your password
                    </Text>

                    <View style={styles.inputContainer}>
                        <View style={styles.flagContainer}>
                            {/* Simple representation of PH flag or just text if image not available */}
                            <Text style={styles.flagText}>🇵🇭</Text>
                            <Text style={styles.countryCode}>+63</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your phone number"
                            placeholderTextColor="#999"
                            keyboardType="phone-pad"
                        />
                    </View>

                    <TouchableOpacity style={styles.continueButton}>
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>

                    <Text style={styles.footerText}>
                        You will receive an SMS or call for verification
                    </Text>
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
        paddingBottom: 10,
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },

    screenTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
        alignSelf: 'flex-start',
    },
    description: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#D3D3D3', // Light gray background for input
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 50,
        width: '100%',
        marginBottom: 24,
    },
    flagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#999',
        paddingRight: 10,
        marginRight: 10,
    },
    flagText: { fontSize: 20, marginRight: 4 },
    countryCode: { fontSize: 16, color: '#333', fontWeight: '500' },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#000',
    },
    continueButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        paddingHorizontal: 60,
        borderRadius: 25,
        width: '80%',
        alignItems: 'center',
        marginBottom: 16,
    },
    continueButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    footerText: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
    },
});
