import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function NotificationSettingsScreen({ navigation }) {
    const [bookingUpdates, setBookingUpdates] = useState(true);
    const [promotions, setPromotions] = useState(false);
    const [walletPayments, setWalletPayments] = useState(true);
    const [droneStatus, setDroneStatus] = useState(true);
    const [soundVibration, setSoundVibration] = useState(true);

    const toggleItem = (label, description, value, onValueChange) => (
        <View style={styles.itemContainer}>
            <View style={styles.textContainer}>
                <Text style={styles.itemLabel}>{label}</Text>
                {description && <Text style={styles.itemDescription}>{description}</Text>}
            </View>
            <Switch
                trackColor={{ false: "#767577", true: "#00C853" }}
                thumbColor={value ? "#fff" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={onValueChange}
                value={value}
            />
        </View>
    );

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
                    <Text style={styles.title}>Notification Settings</Text>

                    <View style={styles.listContainer}>
                        <View style={styles.listHeader}>
                            <Text style={styles.listTitle}>Notifications</Text>
                            <Ionicons name="information-circle-outline" size={20} color="#000" />
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {toggleItem(
                                "Booking Updates",
                                "Get notified about booking confirmations, cancellations, or schedule changes.",
                                bookingUpdates,
                                setBookingUpdates
                            )}
                            <View style={styles.divider} />

                            {toggleItem(
                                "Promotions & Offers",
                                "Receive updates about discounts or loyalty rewards.",
                                promotions,
                                setPromotions
                            )}
                            <View style={styles.divider} />

                            {toggleItem(
                                "Wallet & Payments",
                                "Get alerts for successful top-ups, deductions, and payment issues.",
                                walletPayments,
                                setWalletPayments
                            )}
                            <View style={styles.divider} />

                            {toggleItem(
                                "Drone Status Updates",
                                "Receive live drone delivery status and completion alerts.",
                                droneStatus,
                                setDroneStatus
                            )}
                            <View style={styles.divider} />

                            {toggleItem(
                                "Sound & Vibration",
                                "Customize how you're alerted.",
                                soundVibration,
                                setSoundVibration
                            )}
                        </ScrollView>
                    </View>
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
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        color: '#000'
    },
    listContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    listTitle: { fontSize: 16, fontWeight: 'bold' },

    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', // Align center vertically
        paddingVertical: 12,
    },
    textContainer: {
        flex: 1,
        paddingRight: 16,
    },
    itemLabel: { fontSize: 14, fontWeight: 'bold', color: '#000', marginBottom: 4 },
    itemDescription: { fontSize: 12, color: '#666', lineHeight: 16 },
    divider: { height: 1, backgroundColor: '#F0F0F0' },
});
