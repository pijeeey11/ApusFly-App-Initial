import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function RebookDroneScreen({ navigation, route }) {
    const { operator } = route.params;

    const [selectedService, setSelectedService] = useState('');
    const [showServiceDropdown, setShowServiceDropdown] = useState(false);
    const [showCapacityModal, setShowCapacityModal] = useState(false);
    const [selectedCapacity, setSelectedCapacity] = useState(null);
    const [takeoffPoint, setTakeoffPoint] = useState('');
    const [dropoffPoint, setDropoffPoint] = useState('');
    const [inputLocation, setInputLocation] = useState('');

    const services = [
        { id: 'delivery', name: 'Delivery' },
        { id: 'aerial_photography', name: 'Aerial Photography' },
        { id: 'commercial_filming', name: 'Commercial Filming' },
        { id: 'mapping_surveying', name: 'Mapping and Surveying' },
    ];

    const droneCapacities = [
        {
            id: 'light',
            name: 'Light Drone',
            weight: '< 2 kg',
            maxWeight: 'Max 2 kg',
            icon: 'quadcopter',
            color: '#4CAF50'
        },
        {
            id: 'medium',
            name: 'Medium Drone',
            weight: '< 5 kg',
            maxWeight: 'Max 5 kg',
            icon: 'quadcopter',
            color: '#FF9800'
        },
        {
            id: 'heavy',
            name: 'Heavy Drone',
            weight: '< 10 kg',
            maxWeight: 'Max 10 kg',
            icon: 'quadcopter',
            color: '#F44336'
        },
    ];

    const handleSelectService = (service) => {
        setSelectedService(service.name);
        setShowServiceDropdown(false);

        // Show capacity modal if Delivery is selected
        if (service.id === 'delivery') {
            setShowCapacityModal(true);
        }
    };

    const handleSelectCapacity = (capacity) => {
        setSelectedCapacity(capacity);
        setShowCapacityModal(false);
    };

    const handleSelectLocation = (type) => {
        // Simulate map selection
        Alert.alert(
            'Select Location on Map',
            `Choose ${type} location`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm Location',
                    onPress: () => {
                        if (type === 'Take off Point') {
                            setTakeoffPoint('OLFU Valenzuela\nOrange Location');
                        } else if (type === 'Drop off Point') {
                            setDropoffPoint('Jollibee- Jeep Karuhatan\nRed Location');
                        } else {
                            setInputLocation('Paso De Blas\nUrban Landscapes\nSalonga Location');
                        }
                    }
                }
            ]
        );
    };

    const handleContinue = () => {
        if (!selectedService) {
            Alert.alert('Error', 'Please select a service type');
            return;
        }

        if (selectedService === 'Delivery' && (!takeoffPoint || !dropoffPoint)) {
            Alert.alert('Error', 'Please set both take-off and drop-off points');
            return;
        }

        if (selectedService === 'Aerial Photography' && !inputLocation) {
            Alert.alert('Error', 'Please input location');
            return;
        }

        // Navigate to confirmation screen
        navigation.navigate('ConfirmFlightDetails', {
            operator,
            service: selectedService,
            takeoffPoint,
            dropoffPoint,
            inputLocation,
        });
    };

    const isDelivery = selectedService === 'Delivery';
    const isAerialPhotography = selectedService === 'Aerial Photography';

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#B3E5FC', '#81D4FA', '#4FC3F7']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Logo */}
                <View style={styles.logoContainer}>
                    <MaterialCommunityIcons name="quadcopter" size={50} color="#00C853" />
                    <Text style={styles.logoText}>ApusFly</Text>
                </View>

                {/* Content Card */}
                <View style={styles.contentCard}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={styles.title}>Rebook Aerial Session</Text>

                        {/* Operator Info */}
                        <View style={styles.operatorCard}>
                            <View style={styles.avatarContainer}>
                                <MaterialCommunityIcons name="account-circle" size={50} color="#29B6F6" />
                            </View>
                            <View style={styles.operatorInfo}>
                                <Text style={styles.operatorName}>{operator.operatorName}</Text>
                                <Text style={styles.droneModel}>{operator.droneType}</Text>
                                <View style={styles.ratingRow}>
                                    <Ionicons name="star" size={14} color="#FFB300" />
                                    <Text style={styles.ratingText}>{operator.rating}</Text>
                                    <Text style={styles.lastSession}>Last Session: Dec 23, 2025 - 3:30 PM</Text>
                                </View>
                            </View>
                        </View>

                        {/* Service Type */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <MaterialCommunityIcons name="cube-outline" size={18} color="#333" />
                                <Text style={styles.sectionTitle}>Service Type</Text>
                            </View>

                            <TouchableOpacity
                                style={styles.dropdown}
                                onPress={() => setShowServiceDropdown(!showServiceDropdown)}
                            >
                                <Text style={[styles.dropdownText, !selectedService && styles.placeholderText]}>
                                    {selectedService || 'Delivery'}
                                </Text>
                                <Ionicons name="chevron-down" size={20} color="#29B6F6" />
                            </TouchableOpacity>
                        </View>

                        {/* Choose Location */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Ionicons name="location-outline" size={18} color="#333" />
                                <Text style={styles.sectionTitle}>Choose Location</Text>
                            </View>

                            {isDelivery && (
                                <>
                                    <TouchableOpacity
                                        style={styles.locationButton}
                                        onPress={() => handleSelectLocation('Take off Point')}
                                    >
                                        <MaterialCommunityIcons name="quadcopter" size={24} color="#333" />
                                        <View style={styles.locationTextContainer}>
                                            <Text style={styles.locationLabel}>Take off Point</Text>
                                            {takeoffPoint && (
                                                <Text style={styles.locationValue}>{takeoffPoint}</Text>
                                            )}
                                        </View>
                                        <Ionicons name="navigate-circle-outline" size={24} color="#29B6F6" />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.locationButton}
                                        onPress={() => handleSelectLocation('Drop off Point')}
                                    >
                                        <MaterialCommunityIcons name="quadcopter" size={24} color="#333" />
                                        <View style={styles.locationTextContainer}>
                                            <Text style={styles.locationLabel}>Drop off Point</Text>
                                            {dropoffPoint && (
                                                <Text style={styles.locationValue}>{dropoffPoint}</Text>
                                            )}
                                        </View>
                                        <Ionicons name="navigate-circle-outline" size={24} color="#29B6F6" />
                                    </TouchableOpacity>
                                </>
                            )}

                            {isAerialPhotography && (
                                <>
                                    <TouchableOpacity
                                        style={styles.locationButton}
                                        onPress={() => handleSelectLocation('Input Location')}
                                    >
                                        <MaterialCommunityIcons name="quadcopter" size={24} color="#333" />
                                        <View style={styles.locationTextContainer}>
                                            <Text style={styles.locationLabel}>Input Location</Text>
                                            {inputLocation && (
                                                <Text style={styles.locationValue}>{inputLocation}</Text>
                                            )}
                                        </View>
                                        <Ionicons name="navigate-circle-outline" size={24} color="#29B6F6" />
                                    </TouchableOpacity>

                                    {inputLocation && (
                                        <View style={styles.mapPreview}>
                                            <Text style={styles.mapPlaceholder}>Map Preview</Text>
                                        </View>
                                    )}
                                </>
                            )}
                        </View>

                        {/* Continue Button */}
                        <TouchableOpacity
                            style={styles.continueButton}
                            onPress={handleContinue}
                        >
                            <Text style={styles.continueButtonText}>Continue</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </SafeAreaView>

            {/* Service Dropdown Modal */}
            <Modal
                visible={showServiceDropdown}
                transparent
                animationType="fade"
                onRequestClose={() => setShowServiceDropdown(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowServiceDropdown(false)}
                >
                    <View style={styles.dropdownModal}>
                        {services.map((service) => (
                            <TouchableOpacity
                                key={service.id}
                                style={styles.dropdownItem}
                                onPress={() => handleSelectService(service)}
                            >
                                <Text style={styles.dropdownItemText}>{service.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Drone Capacity Modal */}
            <Modal
                visible={showCapacityModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowCapacityModal(false)}
            >
                <View style={styles.capacityModalOverlay}>
                    <View style={styles.capacityModal}>
                        <Text style={styles.capacityTitle}>Select Drone Capacity</Text>

                        {droneCapacities.map((capacity) => (
                            <TouchableOpacity
                                key={capacity.id}
                                style={styles.capacityItem}
                                onPress={() => handleSelectCapacity(capacity)}
                            >
                                <View style={[styles.capacityIcon, { backgroundColor: capacity.color + '20' }]}>
                                    <MaterialCommunityIcons
                                        name={capacity.icon}
                                        size={32}
                                        color={capacity.color}
                                    />
                                </View>
                                <View style={styles.capacityInfo}>
                                    <Text style={styles.capacityName}>{capacity.name}</Text>
                                    <Text style={styles.capacityWeight}>{capacity.weight}</Text>
                                    <Text style={styles.capacityMax}>{capacity.maxWeight}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>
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
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginTop: 5,
    },
    contentCard: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 20,
    },
    operatorCard: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        borderRadius: 16,
        padding: 12,
        marginBottom: 20,
    },
    avatarContainer: {
        marginRight: 12,
    },
    operatorInfo: {
        flex: 1,
    },
    operatorName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    droneModel: {
        fontSize: 13,
        color: '#666',
        marginTop: 2,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#000',
        marginLeft: 4,
        marginRight: 8,
    },
    lastSession: {
        fontSize: 11,
        color: '#666',
    },
    section: {
        marginBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        marginLeft: 6,
    },
    dropdown: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    dropdownText: {
        fontSize: 15,
        color: '#000',
    },
    placeholderText: {
        color: '#999',
    },
    locationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    locationTextContainer: {
        flex: 1,
        marginLeft: 12,
    },
    locationLabel: {
        fontSize: 15,
        color: '#000',
        fontWeight: '500',
    },
    locationValue: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    mapPreview: {
        height: 150,
        backgroundColor: '#E0E0E0',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    mapPlaceholder: {
        fontSize: 14,
        color: '#999',
    },
    continueButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 20,
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    continueButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    dropdownModal: {
        backgroundColor: '#fff',
        borderRadius: 12,
        width: '100%',
        maxWidth: 300,
        overflow: 'hidden',
    },
    dropdownItem: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    dropdownItemText: {
        fontSize: 15,
        color: '#333',
    },
    capacityModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    capacityModal: {
        backgroundColor: '#E3F2FD',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
    },
    capacityTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 20,
    },
    capacityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    capacityIcon: {
        width: 60,
        height: 60,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    capacityInfo: {
        flex: 1,
    },
    capacityName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    capacityWeight: {
        fontSize: 14,
        color: '#666',
        marginBottom: 2,
    },
    capacityMax: {
        fontSize: 12,
        color: '#999',
    },
});
