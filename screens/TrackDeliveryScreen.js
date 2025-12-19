import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDelivery } from '../context/DeliveryContext';
import { useWallet } from '../context/WalletContext';

export default function TrackDeliveryScreen({ navigation, route }) {
    const { operator, takeOffPoint, dropOffPoint } = route.params;
    const { addOrder } = useDelivery();
    const { addActivity } = useWallet();

    const [isCompleted, setIsCompleted] = React.useState(false);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setIsCompleted(true);

            // Add to history
            const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

            const newOrder = {
                id: Date.now().toString(),
                date: dateStr,
                name: operator.name,
                rating: '5.0',
                price: '₱ 483', // Example price
                details: `From ${takeOffPoint.address || 'Pickup'} to ${dropOffPoint.address || 'Destination'}`,
                image: 'https://randomuser.me/api/portraits/men/1.jpg',
                category: 'Delivery'
            };
            addOrder(newOrder);

            // Add to Transaction History
            const newActivity = {
                id: Date.now().toString(),
                title: 'Drone Delivery',
                subtitle: `Service by ${operator.name}`,
                date: dateStr,
                amount: -483.00,
                type: 'delivery',
                icon: 'package-variant'
            };
            addActivity(newActivity);

            // Directly navigate after a short delay to show the status
            setTimeout(() => {
                navigation.replace('DeliverySuccess', { operator });
            }, 1000);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    // Mock coordinates if not provided (fallback)
    const startCoords = takeOffPoint.latitude ? takeOffPoint : { latitude: 14.6760, longitude: 120.9842 };
    const endCoords = dropOffPoint.latitude ? dropOffPoint : { latitude: 14.6860, longitude: 120.9942 };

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
                        onPress={() => navigation.navigate('Home')}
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

                <Text style={styles.screenTitle}>Track Delivery</Text>

                {/* Map Card */}
                <View style={styles.mapCard}>
                    <View style={styles.mapContainer}>
                        <MapView
                            style={styles.map}
                            initialRegion={{
                                latitude: (startCoords.latitude + endCoords.latitude) / 2,
                                longitude: (startCoords.longitude + endCoords.longitude) / 2,
                                latitudeDelta: 0.05,
                                longitudeDelta: 0.05,
                            }}
                        >
                            <Marker coordinate={startCoords} title="Take Off" pinColor="blue" />
                            <Marker coordinate={endCoords} title="Drop Off" pinColor="red" />
                            <Polyline
                                coordinates={[startCoords, endCoords]}
                                strokeColor="#007AFF"
                                strokeWidth={3}
                            />
                            {/* Drone Marker (Mock position) */}
                            <Marker
                                coordinate={{
                                    latitude: (startCoords.latitude + endCoords.latitude) / 2,
                                    longitude: (startCoords.longitude + endCoords.longitude) / 2,
                                }}
                            >
                                <View style={styles.premiumMarkerCircle}>
                                    <View style={styles.premiumMarkerInner}>
                                        <MaterialCommunityIcons name="quadcopter" size={24} color="#00C853" />
                                    </View>
                                </View>
                            </Marker>
                        </MapView>
                    </View>

                    <View style={styles.statusContainer}>
                        <View style={[styles.statusBadge, isCompleted && styles.successBadge]}>
                            <View style={[styles.statusDot, isCompleted && styles.successDot]} />
                            <Text style={[styles.statusText, isCompleted && styles.successText]}>
                                {isCompleted ? 'Delivery Successful!' : 'Drone is en route to destination'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <MaterialCommunityIcons name="account" size={20} color="#666" />
                        <Text style={styles.infoLabel}>Operator</Text>
                        <Text style={styles.infoValue}>{operator.name}</Text>
                    </View>
                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <MaterialCommunityIcons name="quadcopter" size={20} color="#666" />
                        <Text style={styles.infoLabel}>Drone Model</Text>
                        <Text style={styles.infoValue}>DJI Mavic Air 2S</Text>
                    </View>
                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <MaterialCommunityIcons name="clock-outline" size={20} color="#666" />
                        <Text style={styles.infoLabel}>ETA</Text>
                        <Text style={styles.infoValue}>3:52 PM (7 min remaining)</Text>
                    </View>
                    <View style={styles.divider} />

                    <TouchableOpacity
                        style={styles.contactButton}
                        onPress={() => navigation.navigate('OperatorChat', { operator })}
                    >
                        <Text style={styles.contactButtonText}>Contact Operator</Text>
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
        paddingBottom: 10,
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },

    screenTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 16,
    },

    mapCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        marginHorizontal: 20,
        marginBottom: 16,
        overflow: 'hidden',
        height: 300,
    },
    mapContainer: { flex: 1 },
    map: { width: '100%', height: '100%' },
    statusContainer: {
        position: 'absolute',
        bottom: 16,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#00C853',
    },
    statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00C853', marginRight: 8 },
    statusText: { fontSize: 12, fontWeight: 'bold', color: '#00C853' },

    infoCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 20,
        marginHorizontal: 20,
        padding: 20,
        flex: 1,
    },
    infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
    infoLabel: { flex: 1, marginLeft: 12, fontSize: 14, color: '#666' },
    infoValue: { fontSize: 14, fontWeight: 'bold', color: '#000' },
    divider: { height: 1, backgroundColor: '#ccc' },

    contactButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    contactButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    successText: {
        color: '#00C853',
    },
    premiumMarkerCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#00C853',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    premiumMarkerInner: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
