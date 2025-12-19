import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useDelivery } from '../context/DeliveryContext';

export default function DeliveryScreen({ navigation }) {
    const {
        takeOffPoint,
        dropOffPoint,
        selectedDrone,
        setSelectedDrone
    } = useDelivery();

    const handleLocationSelect = (type) => {
        navigation.navigate('LocationPicker', { type });
    };

    const handleNext = () => {
        if (takeOffPoint && dropOffPoint && selectedDrone) {
            navigation.navigate('AvailableOperators', {
                takeOffPoint,
                dropOffPoint,
                droneType: selectedDrone
            });
        } else {
            // Show alert or toast
            alert('Please select locations and drone type.');
        }
    };

    const DroneOption = ({ type, weight, max, icon, color }) => (
        <TouchableOpacity
            style={[
                styles.droneOption,
                selectedDrone === type && styles.selectedDroneOption
            ]}
            onPress={() => setSelectedDrone(type)}
        >
            <View style={[styles.iconCircle, { backgroundColor: color }]}>
                <MaterialCommunityIcons name={icon} size={32} color="#000" />
            </View>
            <View style={styles.droneInfo}>
                <Text style={styles.droneType}>{type} Drone</Text>
                <Text style={styles.droneWeight}>{weight}</Text>
                <Text style={styles.droneMax}>{max}</Text>
            </View>
        </TouchableOpacity>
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

                <Text style={styles.screenTitle}>Delivery</Text>

                {/* Location Inputs */}
                <View style={styles.locationCard}>
                    <TouchableOpacity
                        style={styles.inputRow}
                        onPress={() => handleLocationSelect('takeOff')}
                    >
                        <MaterialCommunityIcons name="quadcopter" size={24} color="#333" />
                        <Text style={[styles.inputText, !takeOffPoint && styles.placeholderText]}>
                            {takeOffPoint ? takeOffPoint.address : "Take off Point"}
                        </Text>
                        <Ionicons name="location-outline" size={20} color="#666" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity
                        style={styles.inputRow}
                        onPress={() => handleLocationSelect('dropOff')}
                    >
                        <MaterialCommunityIcons name="quadcopter" size={24} color="#333" />
                        <Text style={[styles.inputText, !dropOffPoint && styles.placeholderText]}>
                            {dropOffPoint ? dropOffPoint.address : "Drop off Point"}
                        </Text>
                        <Ionicons name="location-outline" size={20} color="#666" />
                    </TouchableOpacity>
                </View>

                {/* Drone Selection */}
                <View style={styles.selectionCard}>
                    <Text style={styles.selectionTitle}>Select Drone Capacity</Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <DroneOption
                            type="Light"
                            weight="< 2 kg"
                            max="Max 2 kg"
                            icon="package-variant-closed"
                            color="#E0F7FA" // Light Blue
                        />
                        <DroneOption
                            type="Medium"
                            weight="< 5 kg"
                            max="Max 5 kg"
                            icon="package-variant"
                            color="#E0F2F1" // Light Teal
                        />
                        <DroneOption
                            type="Heavy"
                            weight="< 10 kg"
                            max="Max 10 kg"
                            icon="truck-delivery"
                            color="#FFF3E0" // Light Orange
                        />
                    </ScrollView>
                </View>

                {/* Next Button */}
                {takeOffPoint && dropOffPoint && selectedDrone && (
                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                            <Text style={styles.nextButtonText}>Find Operators</Text>
                        </TouchableOpacity>
                    </View>
                )}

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
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 20,
    },

    locationCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        padding: 16,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        height: 50,
    },
    inputText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: '#000',
    },
    placeholderText: { color: '#999' },
    divider: { height: 12 }, // Spacing between inputs

    selectionCard: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
        marginHorizontal: 10,
    },
    selectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#000',
    },
    droneOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedDroneOption: {
        borderColor: '#00C853',
        backgroundColor: '#F1F8E9',
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    droneInfo: { flex: 1 },
    droneType: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    droneWeight: { fontSize: 14, color: '#333', marginTop: 2 },
    droneMax: { fontSize: 12, color: '#666', marginTop: 2 },

    footer: {
        padding: 20,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    nextButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
