import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, Dimensions } from 'react-native';
import MapView from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';

import { useDelivery } from '../context/DeliveryContext';

const { width, height } = Dimensions.get('window');

export default function LocationPickerScreen({ navigation, route }) {
    const { type } = route.params;
    const { setTakeOffPoint, setDropOffPoint } = useDelivery();
    const [region, setRegion] = useState(null);
    const [address, setAddress] = useState('Loading address...');
    const [isMapReady, setIsMapReady] = useState(false);
    const mapRef = useRef(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                alert('Permission to access location was denied');
                setRegion({
                    latitude: 14.5995,
                    longitude: 120.9842,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                });
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setRegion({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.005,
                longitudeDelta: 0.005,
            });
        })();
    }, []);

    const onRegionChangeComplete = async (newRegion) => {
        setRegion(newRegion);
        // Reverse Geocode
        try {
            const result = await Location.reverseGeocodeAsync({
                latitude: newRegion.latitude,
                longitude: newRegion.longitude,
            });

            if (result.length > 0) {
                const addr = result[0];
                const formattedAddress = `${addr.street || ''} ${addr.name || ''}, ${addr.city || ''}`;
                setAddress(formattedAddress.trim() || "Unknown Location");
            } else {
                setAddress("Unknown Location");
            }
        } catch (error) {
            setAddress("Fetching address...");
        }
    };

    const handleConfirm = () => {
        if (region) {
            const locationData = {
                latitude: region.latitude,
                longitude: region.longitude,
                address: address
            };

            if (type === 'takeOff') {
                setTakeOffPoint(locationData);
            } else {
                setDropOffPoint(locationData);
            }

            navigation.goBack();
        }
    };

    return (
        <View style={styles.container}>
            {!region ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#00C853" />
                </View>
            ) : (
                <>
                    <MapView
                        ref={mapRef}
                        style={styles.map}
                        initialRegion={region}
                        onRegionChangeComplete={onRegionChangeComplete}
                        onMapReady={() => setIsMapReady(true)}
                    />

                    {/* Fixed Center Pin */}
                    <View style={styles.centerMarkerContainer} pointerEvents="none">
                        <MaterialCommunityIcons name="map-marker" size={48} color="#FF3B30" style={styles.pinIcon} />
                        <View style={styles.pinShadow} />
                    </View>

                    <SafeAreaView style={styles.overlay} pointerEvents="box-none">
                        {/* Header & Search */}
                        <View style={styles.headerContainer}>
                            <TouchableOpacity
                                style={styles.backButton}
                                onPress={() => navigation.goBack()}
                            >
                                <Ionicons name="arrow-back" size={24} color="#000" />
                            </TouchableOpacity>
                            <View style={styles.searchBar}>
                                <Ionicons name="search" size={20} color="#666" />
                                <TextInput
                                    style={styles.searchInput}
                                    placeholder="Search location..."
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>

                        {/* Footer Address Card */}
                        <View style={styles.footer}>
                            <Text style={styles.label}>
                                {type === 'takeOff' ? 'Take-off Location' : 'Drop-off Location'}
                            </Text>
                            <View style={styles.addressRow}>
                                <MaterialCommunityIcons name="map-marker" size={24} color="#00C853" />
                                <Text style={styles.addressText} numberOfLines={2}>
                                    {address}
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={styles.confirmButton}
                                onPress={handleConfirm}
                            >
                                <Text style={styles.confirmButtonText}>Confirm Location</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { width: '100%', height: '100%' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    centerMarkerContainer: {
        position: 'absolute',
        top: (height / 2) - 48, // Adjust for icon size
        left: (width / 2) - 24,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    pinIcon: { marginBottom: -10 },
    pinShadow: {
        width: 10,
        height: 4,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 5,
    },

    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'space-between',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    backButton: {
        backgroundColor: '#fff',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingHorizontal: 15,
        height: 45,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: '#000',
    },

    footer: {
        backgroundColor: '#fff',
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 10,
    },
    label: {
        fontSize: 12,
        color: '#666',
        marginBottom: 8,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#F5F5F5',
        padding: 12,
        borderRadius: 12,
    },
    addressText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    confirmButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
