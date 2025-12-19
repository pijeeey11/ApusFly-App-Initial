import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function CallSupportScreen({ navigation }) {
    const handleCall = () => {
        Linking.openURL('tel:+1234567890');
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
                    <Text style={styles.title}>Need immediate help?</Text>

                    <Text style={styles.description}>
                        Our support line is available from 8:00 AM – 8:00 PM (local time).
                    </Text>

                    <Text style={styles.description}>
                        Tap "Call Now" to connect with an ApusFly representative.
                    </Text>

                    <TouchableOpacity style={styles.callButton} onPress={handleCall}>
                        <Text style={styles.callButtonText}>Call Now</Text>
                    </TouchableOpacity>

                    <Text style={styles.note}>Carrier charges may apply.</Text>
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
        backgroundColor: '#fff',
        margin: 20,
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 300,
    },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    description: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 16, lineHeight: 22 },
    callButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        paddingHorizontal: 60,
        borderRadius: 10,
        marginTop: 20,
        marginBottom: 16,
    },
    callButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    note: { fontSize: 12, color: '#999' },
});
