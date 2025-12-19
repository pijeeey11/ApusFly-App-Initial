import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWallet } from '../context/WalletContext';

export default function AddFundsScreen({ navigation }) {
    const [amount, setAmount] = useState('');
    const [selectedMethod, setSelectedMethod] = useState(null);

    const { paymentMethods, addFunds } = useWallet();

    const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

    const handleQuickAmount = (value) => {
        setAmount(value.toString());
    };

    const handleAddFunds = () => {
        if (!amount || !selectedMethod) {
            Alert.alert('Error', 'Please enter an amount and select a payment method');
            return;
        }

        // Add funds to wallet
        addFunds(amount, selectedMethod);

        // Show success message and stay on screen
        Alert.alert(
            'Success!',
            `₱${parseFloat(amount).toFixed(2)} has been added to your wallet via ${selectedMethod.type}`,
            [{ text: 'OK' }]
        );

        // Clear form
        setAmount('');
        setSelectedMethod(null);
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
                    <Text style={styles.headerTitle}>Add Funds</Text>
                    <View style={{ width: 32 }} />
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Amount Input */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Enter Amount</Text>
                            <View style={styles.amountInputContainer}>
                                <Text style={styles.currencySymbol}>₱</Text>
                                <TextInput
                                    style={styles.amountInput}
                                    value={amount}
                                    onChangeText={setAmount}
                                    placeholder="0.00"
                                    keyboardType="numeric"
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>

                        {/* Quick Amount Buttons */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Quick Select</Text>
                            <View style={styles.quickAmountGrid}>
                                {quickAmounts.map((value) => (
                                    <TouchableOpacity
                                        key={value}
                                        style={[
                                            styles.quickAmountButton,
                                            amount === value.toString() && styles.quickAmountButtonActive
                                        ]}
                                        onPress={() => handleQuickAmount(value)}
                                    >
                                        <Text style={[
                                            styles.quickAmountText,
                                            amount === value.toString() && styles.quickAmountTextActive
                                        ]}>
                                            ₱{value}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Payment Method Selection */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Select Payment Method</Text>
                            {paymentMethods.map((method) => (
                                <TouchableOpacity
                                    key={method.id}
                                    style={[
                                        styles.methodCard,
                                        selectedMethod?.id === method.id && styles.methodCardSelected
                                    ]}
                                    onPress={() => setSelectedMethod(method)}
                                >
                                    <View style={styles.methodLeft}>
                                        <View style={[styles.methodIcon, { backgroundColor: method.bgColor }]}>
                                            <MaterialCommunityIcons name={method.icon} size={24} color={method.color} />
                                        </View>
                                        <View>
                                            <Text style={styles.methodType}>{method.type}</Text>
                                            <Text style={styles.methodNumber}>{method.number}</Text>
                                        </View>
                                    </View>
                                    {selectedMethod?.id === method.id && (
                                        <Ionicons name="checkmark-circle" size={24} color="#00C853" />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* QR Code Option */}
                        <TouchableOpacity style={styles.qrButton}>
                            <MaterialCommunityIcons name="qrcode-scan" size={24} color="#29B6F6" />
                            <Text style={styles.qrButtonText}>Scan QR Code to Pay</Text>
                        </TouchableOpacity>

                        {/* Add Funds Button */}
                        <TouchableOpacity
                            style={[styles.addButton, (!amount || !selectedMethod) && styles.addButtonDisabled]}
                            onPress={handleAddFunds}
                            disabled={!amount || !selectedMethod}
                        >
                            <Text style={styles.addButtonText}>Add Funds</Text>
                        </TouchableOpacity>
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
        fontSize: 24,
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
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
    },
    amountInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 15,
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    currencySymbol: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginRight: 10,
    },
    amountInput: {
        flex: 1,
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000',
    },
    quickAmountGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    quickAmountButton: {
        width: '31%',
        backgroundColor: '#F5F5F5',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    quickAmountButtonActive: {
        backgroundColor: '#E3F2FD',
        borderColor: '#29B6F6',
    },
    quickAmountText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666',
    },
    quickAmountTextActive: {
        color: '#29B6F6',
    },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F5F5F5',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    methodCardSelected: {
        backgroundColor: '#E8F5E9',
        borderColor: '#00C853',
    },
    methodLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    methodIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    methodType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    methodNumber: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    qrButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E3F2FD',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#BBDEFB',
    },
    qrButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#29B6F6',
        marginLeft: 10,
    },
    addButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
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
    },
});
