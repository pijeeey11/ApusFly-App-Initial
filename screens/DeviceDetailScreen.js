import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function DeviceDetailScreen({ route, navigation }) {
    const { device } = route.params;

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
                    <Text style={styles.sectionTitle}>Device Details</Text>

                    <View style={styles.deviceHeader}>
                        <MaterialCommunityIcons name={device.icon} size={60} color="#000" />
                        <View style={styles.deviceTitleContainer}>
                            <Text style={styles.deviceName}>{device.device}</Text>
                            <View style={[styles.statusDot, { backgroundColor: device.id === 3 ? '#FF5252' : '#00C853' }]} />
                        </View>
                    </View>

                    <View style={styles.detailsContainer}>
                        <View style={styles.detailItem}>
                            <Text style={styles.label}>Device Name</Text>
                            <Text style={styles.value}>{device.device}</Text>
                        </View>

                        <View style={styles.detailItem}>
                            <Text style={styles.label}>Location</Text>
                            <Text style={styles.value}>{device.location}</Text>
                        </View>

                        <View style={styles.detailItem}>
                            <Text style={styles.label}>IP Address</Text>
                            <Text style={styles.value}>{device.ip}</Text>
                        </View>

                        <View style={styles.detailItem}>
                            <Text style={styles.label}>Login Time</Text>
                            <Text style={styles.value}>{device.time}</Text>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.logoutButton}>
                            <Text style={styles.logoutButtonText}>Log Out of This Device</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.reportButton}>
                            <Text style={styles.reportButtonText}>Report Unrecognized Activity</Text>
                        </TouchableOpacity>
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
        padding: 24,
    },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },

    deviceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    deviceTitleContainer: { marginLeft: 20, flexDirection: 'row', alignItems: 'center' },
    deviceName: { fontSize: 20, fontWeight: 'bold', color: '#000', marginRight: 8 },
    statusDot: { width: 10, height: 10, borderRadius: 5 },

    detailsContainer: { gap: 20 },
    detailItem: {},
    label: { fontSize: 12, color: '#999', marginBottom: 4 },
    value: { fontSize: 16, color: '#000', fontWeight: '500' },

    footer: { marginTop: 'auto' },
    logoutButton: {
        backgroundColor: '#FF5252',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#FF5252',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

    reportButton: {
        backgroundColor: '#fff',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FF5252',
    },
    reportButtonText: { color: '#666', fontSize: 14, fontWeight: '500' },
});
