import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView, Alert, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ConfirmFlightScreen({ navigation, route }) {
    const { takeOffPoint, dropOffPoint, droneType, operator } = route.params;
    const [note, setNote] = useState('');
    const [deliveryDetails, setDeliveryDetails] = useState('');

    // Voucher State
    const [modalVisible, setModalVisible] = useState(false);
    const [voucherCode, setVoucherCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [appliedVoucher, setAppliedVoucher] = useState(null);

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

    const handleBookFlight = () => {
        navigation.navigate('BookingConfirmed', {
            operator,
            takeOffPoint,
            dropOffPoint
        });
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

                <Text style={styles.screenTitle}>Confirm Flight Details</Text>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    {/* Operator Card */}
                    <View style={styles.card}>
                        <View style={styles.operatorRow}>
                            <Image source={operator.image} style={styles.avatar} />
                            <View>
                                <Text style={styles.operatorName}>{operator.name}</Text>
                                <View style={styles.ratingRow}>
                                    <Ionicons name="star" size={14} color="#FFD700" />
                                    <Text style={styles.ratingText}>{operator.rating}</Text>
                                    <View style={styles.dot} />
                                    <Text style={styles.priceText}>{operator.price}</Text>
                                </View>
                                <View style={styles.statusRow}>
                                    <View style={styles.statusDot} />
                                    <Text style={styles.statusText}>{operator.status}</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Location Details */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Location</Text>

                        <View style={styles.locationItem}>
                            <View style={styles.locationIconContainer}>
                                <MaterialCommunityIcons name="map-marker" size={20} color="#00C853" />
                            </View>
                            <View style={styles.locationTextContainer}>
                                <Text style={styles.locationLabel}>Take Off Point</Text>
                                <Text style={styles.locationAddress}>{takeOffPoint.address}</Text>
                                <TouchableOpacity onPress={() => navigation.goBack()}>
                                    <Text style={styles.changeLink}>Change Location</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.locationItem}>
                            <View style={styles.locationIconContainer}>
                                <MaterialCommunityIcons name="map-marker" size={20} color="#FF5252" />
                            </View>
                            <View style={styles.locationTextContainer}>
                                <Text style={styles.locationLabel}>Drop Off Point</Text>
                                <Text style={styles.locationAddress}>{dropOffPoint.address}</Text>
                                <TouchableOpacity onPress={() => navigation.goBack()}>
                                    <Text style={styles.changeLink}>Change Location</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Flight Info */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Flight's Info</Text>
                        <View style={styles.infoRow}>
                            <View>
                                <Text style={styles.infoLabel}>Date</Text>
                                <Text style={styles.infoValue}>December 25, 2025</Text>
                            </View>
                            <View>
                                <Text style={styles.infoLabel}>Time</Text>
                                <Text style={styles.infoValue}>3:30 - 3:52</Text>
                            </View>
                        </View>
                    </View>

                    {/* Delivery Item Details */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeader}>
                            <MaterialCommunityIcons name="package-variant-closed" size={18} color="#333" />
                            <Text style={styles.sectionTitle}>Delivery Item Details (Optional)</Text>
                        </View>
                        <TextInput
                            style={styles.noteInput}
                            placeholder="Describe the item to be delivered..."
                            placeholderTextColor="#999"
                            multiline
                            value={deliveryDetails}
                            onChangeText={setDeliveryDetails}
                        />
                    </View>

                    {/* Note */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Note (optional)</Text>
                        <TextInput
                            style={styles.noteInput}
                            placeholder="Add special instructions for the operator..."
                            placeholderTextColor="#999"
                            multiline
                            value={note}
                            onChangeText={setNote}
                        />
                    </View>

                    {/* Voucher Section */}
                    <View style={styles.card}>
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
                </ScrollView>

                {/* Footer Button */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.bookButton} onPress={handleBookFlight}>
                        <Text style={styles.bookButtonText}>Book Flight</Text>
                    </TouchableOpacity>
                </View>

                {/* Voucher Modal */}
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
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
                        </View>
                    </View>
                </Modal>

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
        marginBottom: 20,
    },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },

    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    operatorRow: { flexDirection: 'row', alignItems: 'center' },
    avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 16 },
    operatorName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    ratingText: { fontSize: 12, fontWeight: 'bold', marginLeft: 4, marginRight: 8 },
    dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#666', marginRight: 8 },
    priceText: { fontSize: 12, fontWeight: 'bold', color: '#333' },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00C853', marginRight: 6 },
    statusText: { fontSize: 12, color: '#666' },

    sectionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 12, color: '#333' },
    locationItem: { flexDirection: 'row', alignItems: 'flex-start' },
    locationIconContainer: { marginRight: 12, marginTop: 2 },
    locationTextContainer: { flex: 1 },
    locationLabel: { fontSize: 12, fontWeight: 'bold', color: '#000' },
    locationAddress: { fontSize: 12, color: '#666', marginTop: 2 },
    changeLink: { fontSize: 10, color: '#00C853', marginTop: 4, fontWeight: 'bold' },
    divider: { height: 1, backgroundColor: '#ccc', marginVertical: 12 },

    infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
    infoLabel: { fontSize: 12, color: '#666', marginBottom: 2 },
    infoValue: { fontSize: 14, fontWeight: 'bold', color: '#000' },

    noteInput: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        height: 80,
        textAlignVertical: 'top',
        fontSize: 12,
    },

    footer: {
        padding: 20,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    bookButton: {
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
    bookButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    // Voucher & Modal Styles
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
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
