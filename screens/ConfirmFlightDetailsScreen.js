import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ConfirmFlightDetailsScreen({ navigation, route }) {
    const { operator, service, takeoffPoint, dropoffPoint, inputLocation } = route.params;

    const [note, setNote] = useState('');
    const [shotType, setShotType] = useState('');
    const [deliveryDetails, setDeliveryDetails] = useState('');

    // Voucher State
    const [modalVisible, setModalVisible] = useState(false);
    const [voucherCode, setVoucherCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [appliedVoucher, setAppliedVoucher] = useState(null);

    const basePrice = 5000; // Example base price, should come from params or calculation
    const totalPrice = basePrice - discount;

    const handleBookFlight = () => {
        Alert.alert(
            'Flight Booked!',
            `Your ${service} session with ${operator.operatorName} has been confirmed.`,
            [
                {
                    text: 'OK',
                    onPress: () => navigation.navigate('MyDrones')
                }
            ]
        );
    };

    const handleApplyVoucher = () => {
        if (voucherCode.toLowerCase() === 'apusfly2025') {
            setDiscount(500);
            setAppliedVoucher('APUSFLY2025');
            setModalVisible(false);
            Alert.alert('Success', 'Voucher applied successfully!');
        } else {
            Alert.alert('Error', 'Invalid voucher code.');
        }
    };

    const isDelivery = service === 'Delivery';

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
                    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>

                        {
                            !isDelivery && (
                                <View style={styles.section}>
                                    <View style={styles.sectionHeader}>
                                        <Ionicons name="calendar-outline" size={18} color="#333" />
                                        <Text style={styles.sectionTitle}>Flight's Details</Text>
                                    </View>

                                    <View style={styles.flightInfo}>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>Date</Text>
                                            <Text style={styles.infoValue}>December 23, 2025</Text>
                                        </View>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>Flight Duration</Text>
                                            <Text style={styles.infoValue}>3:30 - 4:15</Text>
                                        </View>
                                    </View>
                                </View>
                            )
                        }

                        {/* Shooting Preferences */}
                        {
                            !isDelivery && (
                                <View style={styles.section}>
                                    <View style={styles.sectionHeader}>
                                        <MaterialCommunityIcons name="camera-outline" size={18} color="#333" />
                                        <Text style={styles.sectionTitle}>Shooting Preferences</Text>
                                    </View>

                                    <TouchableOpacity style={styles.dropdown}>
                                        <Text style={styles.dropdownPlaceholder}>Shot Type</Text>
                                        <Ionicons name="chevron-down" size={20} color="#29B6F6" />
                                    </TouchableOpacity>
                                </View>
                            )
                        }

                        {/* Delivery Item Details */}
                        {
                            isDelivery && (
                                <View style={styles.section}>
                                    <View style={styles.sectionHeader}>
                                        <MaterialCommunityIcons name="package-variant-closed" size={18} color="#333" />
                                        <Text style={styles.sectionTitle}>Delivery Item Details (Optional)</Text>
                                    </View>

                                    <TextInput
                                        style={styles.noteInput}
                                        value={deliveryDetails}
                                        onChangeText={setDeliveryDetails}
                                        placeholder="Describe the item to be delivered..."
                                        placeholderTextColor="#999"
                                        multiline
                                        numberOfLines={3}
                                    />
                                </View>
                            )
                        }

                        {/* Note */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Ionicons name="document-text-outline" size={18} color="#333" />
                                <Text style={styles.sectionTitle}>Note (optional)</Text>
                            </View>

                            <TextInput
                                style={styles.noteInput}
                                value={note}
                                onChangeText={setNote}
                                placeholder="Add special instructions for the operator......"
                                placeholderTextColor="#999"
                                multiline
                                numberOfLines={3}
                            />
                        </View>

                        {/* Voucher Section */}
                        <View style={styles.section}>
                            <TouchableOpacity style={styles.voucherButton} onPress={() => setModalVisible(true)}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <MaterialCommunityIcons name="ticket-percent-outline" size={20} color="#00C853" />
                                    <Text style={styles.voucherButtonText}>
                                        {appliedVoucher ? `Voucher Applied: ${appliedVoucher}` : "Apply Voucher / Promo Code"}
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#666" />
                            </TouchableOpacity>
                        </View>


                        {/* Book Flight Button */}
                        <TouchableOpacity
                            style={styles.bookButton}
                            onPress={handleBookFlight}
                        >
                            <Text style={styles.bookButtonText}>Book Flight</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                {/* Voucher Modal */}
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Enter Promo Code</Text>
                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <Ionicons name="close" size={24} color="#000" />
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.modalSubtitle}>Enter your voucher code to get discounts.</Text>

                            <TextInput
                                style={styles.modalInput}
                                value={voucherCode}
                                onChangeText={setVoucherCode}
                                placeholder="e.g. APUSFLY2025"
                                placeholderTextColor="#999"
                                autoCapitalize="characters"
                            />

                            <TouchableOpacity style={styles.applyButton} onPress={handleApplyVoucher}>
                                <Text style={styles.applyButtonText}>Apply Code</Text>
                            </TouchableOpacity>
                        </KeyboardAvoidingView>
                    </View>
                </Modal>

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
        padding: 16,
        paddingBottom: 100,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
    },
    operatorCard: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        borderRadius: 16,
        padding: 10,
        marginBottom: 12,
        alignItems: 'center',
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
    },
    priceContainer: {
        alignItems: 'flex-end',
    },
    priceLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    originalPrice: {
        fontSize: 12,
        color: '#999',
        textDecorationLine: 'line-through',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#00C853',
        marginRight: 6,
    },
    statusText: {
        fontSize: 12,
        color: '#00C853',
        fontWeight: '600',
    },
    section: {
        marginBottom: 12,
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
    locationItem: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    mapPreview: {
        width: 60,
        height: 60,
        backgroundColor: '#E0E0E0',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    mapPlaceholder: {
        fontSize: 10,
        color: '#999',
    },
    locationDetails: {
        flex: 1,
        justifyContent: 'center',
    },
    locationTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        marginBottom: 2,
    },
    locationAddress: {
        fontSize: 13,
        color: '#333',
        fontWeight: '500',
    },
    locationSubtext: {
        fontSize: 11,
        color: '#666',
    },
    flightInfo: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    infoLabel: {
        fontSize: 14,
        color: '#666',
    },
    infoValue: {
        fontSize: 14,
        color: '#000',
        fontWeight: '500',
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
    dropdownPlaceholder: {
        fontSize: 15,
        color: '#999',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        fontSize: 14,
        color: '#000',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    noteInput: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        fontSize: 14,
        color: '#000',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        minHeight: 60,
        textAlignVertical: 'top',
    },
    voucherButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
    },
    voucherButtonText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '600',
        marginLeft: 8,
    },
    bookButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        minHeight: 300,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
    },
    modalInput: {
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#000',
        marginBottom: 24,
        textAlign: 'center',
        letterSpacing: 1,
        fontWeight: '600',
    },
    applyButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    applyButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
