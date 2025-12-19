import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginActivityScreen({ navigation }) {
    const logins = [
        {
            id: 1,
            device: 'Macbook Pro',
            icon: 'laptop-mac',
            location: 'Valenzuela City, Philippines',
            time: 'Nov 10, 2025 • 10:23 PM',
            active: true,
            ip: '192.168.1.193'
        },
        {
            id: 2,
            device: 'iPhone 14 Pro',
            icon: 'cellphone',
            location: 'Valenzuela City, Philippines',
            time: 'Nov 4, 2025 • 10:23 PM',
            active: true,
            ip: '192.168.1.194'
        },
        {
            id: 3,
            device: 'Samsung S25+',
            icon: 'cellphone-android',
            location: 'Valenzuela City, Philippines',
            time: 'Nov 1, 2025 • 10:23 PM',
            active: false, // Red dot in image implies inactive or issue? Or maybe just different status. Assuming active/inactive for now.
            // Actually image shows red dot. Let's assume it means "Signed out" or "Unrecognized"? 
            // Or maybe just "Active now" vs "Last active". 
            // The green dot usually means active. Red might mean something else.
            // I'll stick to green for active.
            ip: '192.168.1.195'
        }
    ];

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

                    <Text style={styles.headerTitle}>Login Activity</Text>
                    <View style={{ width: 28 }} />
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Recent Logins</Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {logins.map((login) => (
                            <TouchableOpacity
                                key={login.id}
                                style={styles.loginItem}
                                onPress={() => navigation.navigate('DeviceDetail', { device: login })}
                            >
                                <View style={styles.iconContainer}>
                                    <MaterialCommunityIcons name={login.icon} size={40} color="#000" />
                                </View>
                                <View style={styles.infoContainer}>
                                    <View style={styles.deviceRow}>
                                        <Text style={styles.deviceName}>{login.device}</Text>
                                        <View style={[styles.statusDot, { backgroundColor: login.id === 3 ? '#FF5252' : '#00C853' }]} />
                                    </View>
                                    <Text style={styles.location}>{login.location}</Text>
                                    <Text style={styles.time}>{login.time}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#666" />
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.logoutButton}>
                            <Text style={styles.logoutButtonText}>Log Out of All Devices</Text>
                        </TouchableOpacity>
                        <Text style={styles.footerText}>
                            If you notice unfamiliar activity, change your password immediately.
                        </Text>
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
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#000' },

    card: {
        flex: 1,
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        padding: 20,
    },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 20 },

    loginItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        padding: 16,
        marginBottom: 12,
    },
    iconContainer: { marginRight: 16 },
    infoContainer: { flex: 1 },
    deviceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    deviceName: { fontSize: 16, fontWeight: 'bold', color: '#000', marginRight: 6 },
    statusDot: { width: 8, height: 8, borderRadius: 4 },
    location: { fontSize: 12, color: '#666', marginBottom: 2 },
    time: { fontSize: 12, color: '#999' },

    footer: { marginTop: 'auto', paddingTop: 20 },
    logoutButton: {
        backgroundColor: '#FF5252',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
        // Shadow
        shadowColor: '#FF5252',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    footerText: { fontSize: 12, color: '#666', textAlign: 'center', paddingHorizontal: 10 },
});
