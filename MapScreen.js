import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text, Dimensions, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import MenuDrawer from './components/MenuDrawer';
import BottomNavigation from './components/BottomNavigation';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ navigation, route }) {
    const [menuVisible, setMenuVisible] = useState(false);
    const [selectedDrone, setSelectedDrone] = useState(null);

    // Handle navigation from other screens requesting to open the drawer
    React.useEffect(() => {
        if (route.params?.openDrawer) {
            setMenuVisible(true);
            navigation.setParams({ openDrawer: undefined });
        }
    }, [route.params?.openDrawer]);

    // Mock drone data
    const drones = [
        { id: 1, latitude: 14.7011, longitude: 120.9830, name: "Drone 1", type: "Delivery", status: "Active", operator: "John Doe" },
        { id: 2, latitude: 14.6950, longitude: 120.9900, name: "Drone 2", type: "Surveillance", status: "Idle", operator: "Jane Smith" },
        { id: 3, latitude: 14.6880, longitude: 120.9800, name: "Drone 3", type: "Inspection", status: "Maintenance", operator: "Mike Johnson" },
        { id: 4, latitude: 14.6800, longitude: 120.9950, name: "Drone 4", type: "Delivery", status: "Active", operator: "Sarah Lee" },
    ];

    const handleServiceSelect = (serviceId) => {
        console.log('Selected service:', serviceId);
    };

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: 14.6911,
                    longitude: 120.9830,
                    latitudeDelta: 0.04,
                    longitudeDelta: 0.04,
                }}
                onPress={() => setSelectedDrone(null)} // Close details on map click
            >
                {drones.map((drone) => (
                    <Marker
                        key={drone.id}
                        coordinate={{ latitude: drone.latitude, longitude: drone.longitude }}
                        anchor={{ x: 0.5, y: 1 }}
                        onPress={(e) => {
                            e.stopPropagation();
                            setSelectedDrone(drone);
                        }}
                    >
                        <View style={styles.markerContainer}>
                            <View style={[styles.premiumMarkerCircle, { borderColor: drone.status === 'Active' ? '#00C853' : drone.status === 'Idle' ? '#007AFF' : '#FF5252' }]}>
                                <View style={styles.premiumMarkerInner}>
                                    <MaterialCommunityIcons
                                        name="quadcopter"
                                        size={28}
                                        color={drone.status === 'Active' ? '#00C853' : drone.status === 'Idle' ? '#007AFF' : '#FF5252'}
                                    />
                                </View>
                            </View>
                            <View style={[styles.markerPointer, { borderTopColor: drone.status === 'Active' ? '#00C853' : drone.status === 'Idle' ? '#007AFF' : '#FF5252' }]} />
                        </View>
                    </Marker>
                ))}
            </MapView>

            {/* Search Bar Overlay */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => setMenuVisible(true)}
                    >
                        <Ionicons name="menu" size={24} color="black" />
                    </TouchableOpacity>

                    <TextInput
                        style={styles.input}
                        placeholder="Where to?"
                        placeholderTextColor="#666"
                    />

                    <View style={styles.rightIcons}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="mic" size={20} color="#666" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => navigation.navigate('Notifications')}
                        >
                            <MaterialCommunityIcons name="quadcopter" size={24} color="black" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Drone Details Card (Custom Modal) */}
            {selectedDrone && (
                <View style={styles.droneDetailsCard}>
                    <View style={styles.droneDetailsHeader}>
                        <Text style={styles.droneName}>{selectedDrone.name}</Text>
                        <TouchableOpacity onPress={() => setSelectedDrone(null)}>
                            <Ionicons name="close-circle" size={24} color="#666" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.droneInfoRow}>
                        <Text style={styles.droneLabel}>Type:</Text>
                        <Text style={styles.droneValue}>{selectedDrone.type}</Text>
                    </View>
                    <View style={styles.droneInfoRow}>
                        <Text style={styles.droneLabel}>Status:</Text>
                        <View style={[styles.statusBadge, selectedDrone.status === 'Active' ? styles.activeBadge : styles.inactiveBadge]}>
                            <Text style={styles.statusText}>{selectedDrone.status}</Text>
                        </View>
                    </View>
                    <View style={styles.droneInfoRow}>
                        <Text style={styles.droneLabel}>Operator:</Text>
                        <Text style={styles.droneValue}>{selectedDrone.operator}</Text>
                    </View>
                </View>
            )}

            {/* Bottom Navigation */}
            {!selectedDrone && (
                <BottomNavigation
                    currentRoute="Home"
                />
            )}

            {/* Menu Drawer (Left Side) */}
            <MenuDrawer
                visible={menuVisible}
                onClose={() => setMenuVisible(false)}
                navigation={navigation}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    map: {
        width: '100%',
        height: '100%',
    },
    searchContainer: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 10,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 30,
        paddingVertical: 10,
        paddingHorizontal: 15,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    iconButton: {
        padding: 5,
    },
    input: {
        flex: 1,
        fontSize: 16,
        marginLeft: 10,
        color: '#000',
    },
    rightIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    markerContainer: {
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    droneIconContainer: {
        width: 50,
        height: 50,
        backgroundColor: 'rgba(135, 206, 250, 0.9)', // Increased opacity
        borderRadius: 25, // Half of width/height
        borderWidth: 2,
        borderColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden', // Ensure content doesn't spill
    },
    centerDot: {
        position: 'absolute',
        width: 6,
        height: 6,
        backgroundColor: '#007AFF',
        borderRadius: 3,
    },
    droneDetailsCard: {
        position: 'absolute',
        bottom: 40,
        left: 20,
        right: 20,
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        zIndex: 20,
    },
    droneDetailsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    droneName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    droneInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    droneLabel: {
        fontSize: 14,
        color: '#666',
        width: 80,
    },
    droneValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    activeBadge: {
        backgroundColor: '#E8F5E9',
    },
    inactiveBadge: {
        backgroundColor: '#FFEBEE',
    },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333',
    },
    markerContainer: {
        width: 80, // Increased to accommodate shadows and prevent clipping
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
    },
    // Premium Marker Styles
    premiumMarkerCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#fff',
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    premiumMarkerInner: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    markerPointer: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 10,
        borderRightWidth: 10,
        borderTopWidth: 12,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        marginTop: -2,
    },
});
