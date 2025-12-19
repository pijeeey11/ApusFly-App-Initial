import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AvailableOperatorsScreen({ navigation, route }) {
    const { takeOffPoint, dropOffPoint, droneType } = route.params;
    const [selectedOperator, setSelectedOperator] = useState(null);

    const operators = [
        {
            id: 1,
            name: 'Tampi Loopac',
            price: '₱ 483',
            rating: 4.9,
            status: 'Available',
            image: require('../assets/icon.png') // Placeholder
        },
        {
            id: 2,
            name: 'Saitama',
            price: '₱ 760',
            rating: 5.0,
            status: 'Available',
            image: require('../assets/icon.png') // Placeholder
        },
        {
            id: 3,
            name: 'Pj Handsome',
            price: '₱ 1,000',
            rating: 4.8,
            status: 'Not Available',
            image: require('../assets/icon.png') // Placeholder
        }
    ];

    const handleConfirm = () => {
        if (selectedOperator) {
            navigation.navigate('ConfirmFlight', {
                takeOffPoint,
                dropOffPoint,
                droneType,
                operator: selectedOperator
            });
        }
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

                {/* Route Summary */}
                <View style={styles.routeCard}>
                    <Text style={styles.screenTitle}>Delivery</Text>
                    <View style={styles.locationRow}>
                        <MaterialCommunityIcons name="quadcopter" size={20} color="#333" />
                        <Text style={styles.locationText} numberOfLines={1}>{takeOffPoint.address}</Text>
                        <Ionicons name="location-outline" size={16} color="#666" />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.locationRow}>
                        <MaterialCommunityIcons name="quadcopter" size={20} color="#333" />
                        <Text style={styles.locationText} numberOfLines={1}>{dropOffPoint.address}</Text>
                        <Ionicons name="location-outline" size={16} color="#666" />
                    </View>
                </View>

                {/* Operators List */}
                <View style={styles.listCard}>
                    <Text style={styles.listTitle}>Available Operators</Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {operators.map((operator) => (
                            <TouchableOpacity
                                key={operator.id}
                                style={[
                                    styles.operatorItem,
                                    selectedOperator?.id === operator.id && styles.selectedOperatorItem,
                                    operator.status === 'Not Available' && styles.disabledOperatorItem
                                ]}
                                onPress={() => operator.status === 'Available' && setSelectedOperator(operator)}
                                disabled={operator.status === 'Not Available'}
                            >
                                <Image source={operator.image} style={styles.avatar} />
                                <View style={styles.operatorInfo}>
                                    <Text style={styles.operatorName}>{operator.name}</Text>
                                    <Text style={styles.operatorPrice}>{operator.price}</Text>
                                    <View style={styles.statusRow}>
                                        <View style={[
                                            styles.statusDot,
                                            { backgroundColor: operator.status === 'Available' ? '#00C853' : '#FF5252' }
                                        ]} />
                                        <Text style={styles.statusText}>{operator.status}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Confirm Button */}
                {selectedOperator && (
                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                            <Text style={styles.confirmButtonText}>Confirm Operator</Text>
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

    routeCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        padding: 16,
    },
    screenTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 12,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
    },
    locationText: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333' },
    divider: { height: 8 },

    listCard: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
        marginHorizontal: 10,
    },
    listTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 16, color: '#000' },

    operatorItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedOperatorItem: {
        borderColor: '#00C853',
        backgroundColor: '#E8F5E9',
    },
    disabledOperatorItem: {
        opacity: 0.6,
    },
    avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 16 },
    operatorInfo: { flex: 1 },
    operatorName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    operatorPrice: { fontSize: 14, fontWeight: 'bold', color: '#333', marginTop: 2 },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
    statusText: { fontSize: 12, color: '#666' },

    footer: {
        padding: 20,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    confirmButton: {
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
    confirmButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
