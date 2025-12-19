import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function BookingConfirmedScreen({ navigation, route }) {
    const { operator, takeOffPoint, dropOffPoint } = route.params;

    const handleContinue = () => {
        navigation.navigate('TrackDelivery', {
            operator,
            takeOffPoint,
            dropOffPoint
        });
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
                        onPress={() => navigation.navigate('Home')} // Or navigate to root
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

                <View style={styles.card}>
                    <Text style={styles.title}>Booking Confirmed!</Text>
                    <Text style={styles.subtitle}>Your delivery has been successfully scheduled.</Text>
                    <Text style={styles.orderId}>Order ID: #AFD-20251225</Text>

                    <View style={styles.iconContainer}>
                        <View style={styles.circle}>
                            <Ionicons name="checkmark" size={60} color="#fff" />
                        </View>
                    </View>

                    <Text style={styles.footerText}>Your operator will begin preparing for pickup.</Text>

                    <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>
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
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        marginHorizontal: 20,
        marginBottom: 40,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 8 },
    subtitle: { fontSize: 14, color: '#333', textAlign: 'center', marginBottom: 4 },
    orderId: { fontSize: 12, color: '#666', marginBottom: 40 },

    iconContainer: {
        marginBottom: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#00C853',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: '#000', // Black border as per design
    },

    footerText: { fontSize: 14, color: '#333', textAlign: 'center', marginBottom: 30 },

    continueButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        paddingHorizontal: 60,
        borderRadius: 12,
        alignItems: 'center',
        width: '100%',
    },
    continueButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
