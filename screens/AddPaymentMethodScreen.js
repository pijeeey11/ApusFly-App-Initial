import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWallet } from '../context/WalletContext';

export default function AddPaymentMethodScreen({ navigation }) {
    const [selectedType, setSelectedType] = useState(null);
    const [accountNumber, setAccountNumber] = useState('');
    const [accountName, setAccountName] = useState('');

    const { addPaymentMethod } = useWallet();

    const paymentTypes = [
        { id: 'gcash', name: 'GCash', icon: 'wallet', color: '#007DFF', bgColor: '#E3F2FD', placeholder: '09XX XXX XXXX', canTopUp: true, canPay: true },
        { id: 'maya', name: 'Maya', icon: 'credit-card', color: '#00D632', bgColor: '#E8F5E9', placeholder: '09XX XXX XXXX', canTopUp: true, canPay: true },
        { id: 'visa', name: 'VISA', icon: 'credit-card-outline', color: '#1A1F71', bgColor: '#F3E5F5', placeholder: 'XXXX XXXX XXXX XXXX', canTopUp: false, canPay: true },
        { id: 'mastercard', name: 'Mastercard', icon: 'credit-card-outline', color: '#EB001B', bgColor: '#FFEBEE', placeholder: 'XXXX XXXX XXXX XXXX', canTopUp: false, canPay: true },
    ];

    const handleAddPayment = () => {
        if (!selectedType || !accountNumber || !accountName) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // Add payment method
        const result = addPaymentMethod({
            type: selectedType.name,
            number: accountNumber,
            icon: selectedType.icon,
            color: selectedType.color,
            bgColor: selectedType.bgColor,
            canTopUp: selectedType.canTopUp,
            canPay: selectedType.canPay,
        });

        // Check if addition was successful
        if (!result.success) {
            Alert.alert('Already Exists', result.message);
            return;
        }

        // Show success message and stay on screen
        Alert.alert(
            'Success!',
            `${selectedType.name} payment method has been added successfully`,
            [{ text: 'OK' }]
        );

        // Clear form
        setSelectedType(null);
        setAccountNumber('');
        setAccountName('');
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E0F7FA', '#81D4FA', '#29B6F6']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back-circle-outline" size={32} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Add Payment Method</Text>
                    <View style={{ width: 32 }} />
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Select Payment Type */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Select Payment Type</Text>
                            <View style={styles.typeGrid}>
                                {paymentTypes.map((type) => (
                                    <TouchableOpacity
                                        key={type.id}
                                        style={[
                                            styles.typeCard,
                                            selectedType?.id === type.id && styles.typeCardSelected
                                        ]}
                                        onPress={() => setSelectedType(type)}
                                    >
                                        <View style={[styles.typeIcon, { backgroundColor: type.bgColor }]}>
                                            <MaterialCommunityIcons name={type.icon} size={28} color={type.color} />
                                        </View>
                                        <Text style={styles.typeName}>{type.name}</Text>
                                        {selectedType?.id === type.id && (
                                            <View style={styles.checkmark}>
                                                <Ionicons name="checkmark-circle" size={20} color="#00C853" />
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Account Details */}
                        {selectedType && (
                            <>
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Account Number</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={accountNumber}
                                        onChangeText={setAccountNumber}
                                        placeholder={selectedType.placeholder}
                                        keyboardType="numeric"
                                        placeholderTextColor="#999"
                                    />
                                </View>

                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Account Name</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={accountName}
                                        onChangeText={setAccountName}
                                        placeholder="Enter account holder name"
                                        placeholderTextColor="#999"
                                    />
                                </View>

                                {/* Security Note */}
                                <View style={styles.securityNote}>
                                    <Ionicons name="shield-checkmark" size={20} color="#00C853" />
                                    <Text style={styles.securityText}>
                                        Your payment information is encrypted and secure
                                    </Text>
                                </View>

                                {/* Add Button */}
                                <TouchableOpacity
                                    style={[
                                        styles.addButton,
                                        (!accountNumber || !accountName) && styles.addButtonDisabled
                                    ]}
                                    onPress={handleAddPayment}
                                    disabled={!accountNumber || !accountName}
                                >
                                    <Ionicons name="add-circle" size={20} color="#fff" />
                                    <Text style={styles.addButtonText}>Add Payment Method</Text>
                                </TouchableOpacity>
                            </>
                        )}

                        {!selectedType && (
                            <View style={styles.emptyState}>
                                <MaterialCommunityIcons name="credit-card-plus" size={64} color="#CCC" />
                                <Text style={styles.emptyText}>Select a payment type to continue</Text>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 10,
        overflow: 'hidden',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
    },
    typeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    typeCard: {
        width: '48%',
        backgroundColor: '#F5F5F5',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0',
        position: 'relative',
    },
    typeCardSelected: {
        backgroundColor: '#E8F5E9',
        borderColor: '#00C853',
    },
    typeIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    typeName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    checkmark: {
        position: 'absolute',
        top: 8,
        right: 8,
    },
    input: {
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#000',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    securityNote: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        padding: 12,
        borderRadius: 10,
        marginBottom: 20,
    },
    securityText: {
        flex: 1,
        fontSize: 13,
        color: '#2E7D32',
        marginLeft: 10,
    },
    addButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    addButtonDisabled: {
        backgroundColor: '#CCC',
        shadowOpacity: 0,
        elevation: 0,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        marginTop: 16,
    },
});
