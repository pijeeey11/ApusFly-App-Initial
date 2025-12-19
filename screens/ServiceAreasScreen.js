import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ServiceAreasScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');

    const serviceAreas = [
        {
            id: 1,
            city: 'Valenzuela City',
            status: 'Available',
            statusColor: '#00C853',
            buttonText: 'Book Me',
            buttonColor: '#00C853',
            icon: 'map-marker-check'
        },
        {
            id: 2,
            city: 'Manila',
            status: 'Coming Soon',
            statusColor: '#757575',
            buttonText: 'Notify Me',
            buttonColor: '#757575',
            icon: 'map-marker-outline'
        },
        {
            id: 3,
            city: 'Quezon City',
            status: 'Coming Soon',
            statusColor: '#757575',
            buttonText: 'Notify Me',
            buttonColor: '#757575',
            icon: 'map-marker-outline'
        },
        {
            id: 4,
            city: 'Malabon City',
            status: 'Coming Soon',
            statusColor: '#757575',
            buttonText: 'Notify Me',
            buttonColor: '#757575',
            icon: 'map-marker-outline'
        },
    ];

    const handleBookOrNotify = (area) => {
        if (area.status === 'Available') {
            navigation.navigate('Services');
        } else {
            Alert.alert('Notify Me', `We'll notify you when we're available in ${area.city}!`);
        }
    };

    const filteredAreas = serviceAreas.filter(area =>
        area.city.toLowerCase().includes(searchQuery.toLowerCase())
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
                        onPress={() => navigation.navigate('Home', { openDrawer: true })}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Logo */}
                <View style={styles.logoContainer}>
                    <MaterialCommunityIcons name="quadcopter" size={40} color="#2C3E50" />
                    <Text style={styles.logoText}>ApusFly</Text>
                </View>

                {/* Map Preview with Location */}
                <View style={styles.mapContainer}>
                    <View style={styles.mapWrapper}>
                        <MapView
                            style={styles.map}
                            initialRegion={{
                                latitude: 14.7011,
                                longitude: 120.9830,
                                latitudeDelta: 0.05,
                                longitudeDelta: 0.05,
                            }}
                        >
                            <Marker
                                coordinate={{ latitude: 14.7011, longitude: 120.9830 }}
                                title="Valenzuela City"
                                description="Service Available"
                            />
                        </MapView>
                    </View>
                    <Text style={styles.currentLocation}>Valenzuela City</Text>
                </View>

                {/* White Content Card */}
                <View style={styles.contentCard}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Title */}
                        <Text style={styles.title}>Service Areas</Text>

                        {/* Search Bar */}
                        <View style={styles.searchContainer}>
                            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search your city or barangay"
                                placeholderTextColor="#999"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        {/* Service Areas List */}
                        {filteredAreas.map((area) => (
                            <View key={area.id} style={styles.areaCard}>
                                <View style={styles.areaLeft}>
                                    <View style={[styles.iconCircle, { backgroundColor: area.statusColor + '20' }]}>
                                        <MaterialCommunityIcons
                                            name={area.icon}
                                            size={24}
                                            color={area.statusColor}
                                        />
                                    </View>
                                    <View style={styles.areaInfo}>
                                        <Text style={styles.cityName}>{area.city}</Text>
                                        <Text style={[styles.statusText, { color: area.statusColor }]}>
                                            {area.status}
                                        </Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={[styles.actionButton, { backgroundColor: area.buttonColor }]}
                                    onPress={() => handleBookOrNotify(area)}
                                >
                                    <Text style={styles.actionButtonText}>{area.buttonText}</Text>
                                </TouchableOpacity>
                            </View>
                        ))}

                        {filteredAreas.length === 0 && (
                            <View style={styles.emptyState}>
                                <MaterialCommunityIcons name="map-marker-off" size={60} color="#ccc" />
                                <Text style={styles.emptyText}>No service areas found</Text>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    backButton: {
        width: 28,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        gap: 8,
    },
    logoText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    mapContainer: {
        paddingHorizontal: 20,
        paddingBottom: 15,
    },
    mapWrapper: {
        height: 150,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 8,
        backgroundColor: '#E3F2FD',
    },
    map: {
        width: '100%',
        height: '100%',
    },
    currentLocation: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        textAlign: 'center',
    },
    contentCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 20,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#000',
    },
    areaCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    areaLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    areaInfo: {
        flex: 1,
    },
    cityName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 4,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    actionButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        marginTop: 12,
    },
});
