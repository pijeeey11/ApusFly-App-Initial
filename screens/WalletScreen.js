import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, RefreshControl, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWallet } from '../context/WalletContext';

export default function WalletScreen({ navigation }) {
    const [refreshing, setRefreshing] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [showMethodModal, setShowMethodModal] = useState(false);

    const { balance, paymentMethods, recentActivity, removePaymentMethod, setDefaultPaymentMethod } = useWallet();

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1500);
    };

    const getTransactionIconColor = (type) => {
        switch (type) {
            case 'delivery':
                return '#FF6B6B';
            case 'photography':
                return '#4ECDC4';
            case 'topup':
                return '#95E1D3';
            case 'redeem':
                return '#FFD700';
            default:
                return '#999';
        }
    };

    const handleMethodPress = (method) => {
        setSelectedMethod(method);
        setShowMethodModal(true);
    };

    const handleSetDefault = () => {
        setDefaultPaymentMethod(selectedMethod.id);
        setShowMethodModal(false);
        setSelectedMethod(null);
    };

    const handleRemove = () => {
        if (paymentMethods.length === 1) {
            alert('You must have at least one payment method');
            return;
        }
        removePaymentMethod(selectedMethod.id);
        setShowMethodModal(false);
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
                    <TouchableOpacity onPress={() => navigation.navigate('Home', { openDrawer: true })} style={styles.backButton}>
                        <Ionicons name="arrow-back-circle-outline" size={32} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Wallet and Payments</Text>
                    <TouchableOpacity style={styles.infoButton}>
                        <Ionicons name="information-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                    >
                        {/* Available Balance Card */}
                        <View style={styles.balanceCard}>
                            <View style={styles.balanceHeader}>
                                <Text style={styles.balanceLabel}>Available Balance</Text>
                                <View style={styles.walletIconContainer}>
                                    <MaterialCommunityIcons name="wallet" size={28} color="#29B6F6" />
                                </View>
                            </View>
                            <Text style={styles.balanceAmount}>₱{balance.toFixed(2)}</Text>
                            <TouchableOpacity
                                style={styles.addFundsButton}
                                onPress={() => navigation.navigate('AddFunds')}
                            >
                                <Ionicons name="add-circle" size={20} color="#fff" />
                                <Text style={styles.addFundsText}>Add Funds</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Payment Methods */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Payment Methods</Text>
                            {paymentMethods.map((method) => (
                                <TouchableOpacity
                                    key={method.id}
                                    style={styles.paymentMethodCard}
                                    onPress={() => handleMethodPress(method)}
                                >
                                    <View style={styles.paymentMethodLeft}>
                                        <View style={[styles.paymentIconContainer, { backgroundColor: method.bgColor }]}>
                                            <MaterialCommunityIcons name={method.icon} size={24} color={method.color} />
                                        </View>
                                        <View style={styles.paymentMethodInfo}>
                                            <View style={styles.paymentMethodHeader}>
                                                <Text style={styles.paymentMethodType}>{method.type}</Text>
                                                {method.verified && (
                                                    <MaterialCommunityIcons name="check-decagram" size={16} color="#00C853" />
                                                )}
                                                {method.isDefault && (
                                                    <View style={styles.defaultBadge}>
                                                        <Text style={styles.defaultBadgeText}>Default</Text>
                                                    </View>
                                                )}
                                            </View>
                                            <Text style={styles.paymentMethodNumber}>{method.number}</Text>
                                            <View style={styles.usageIndicators}>
                                                {method.canTopUp && (
                                                    <View style={styles.usageTag}>
                                                        <Ionicons name="arrow-down-circle" size={12} color="#00C853" />
                                                        <Text style={styles.usageTagText}>Top-up</Text>
                                                    </View>
                                                )}
                                                {method.canPay && (
                                                    <View style={styles.usageTag}>
                                                        <Ionicons name="card" size={12} color="#2196F3" />
                                                        <Text style={styles.usageTagText}>Payments</Text>
                                                    </View>
                                                )}
                                            </View>
                                        </View>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color="#999" />
                                </TouchableOpacity>
                            ))}
                            <TouchableOpacity
                                style={styles.addPaymentButton}
                                onPress={() => navigation.navigate('AddPaymentMethod')}
                            >
                                <Ionicons name="add-circle" size={20} color="#00C853" />
                                <Text style={styles.addPaymentText}>Add Payment Method</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Recent Activity */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>Recent Activity</Text>
                                <TouchableOpacity>
                                    <Text style={styles.seeAllText}>See All</Text>
                                </TouchableOpacity>
                            </View>
                            {recentActivity.slice(0, 5).map((activity) => (
                                <View key={activity.id} style={styles.activityItem}>
                                    <View style={[styles.activityIconContainer, { backgroundColor: getTransactionIconColor(activity.type) + '20' }]}>
                                        <MaterialCommunityIcons
                                            name={activity.icon}
                                            size={20}
                                            color={getTransactionIconColor(activity.type)}
                                        />
                                    </View>
                                    <View style={styles.activityLeft}>
                                        <Text style={styles.activityTitle}>{activity.title}</Text>
                                        <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
                                        <Text style={styles.activityDate}>{activity.date}</Text>
                                    </View>
                                    <Text style={[
                                        styles.activityAmount,
                                        { color: activity.amount > 0 ? '#00C853' : '#333' }
                                    ]}>
                                        {activity.amount > 0 ? '+' : ''}₱{Math.abs(activity.amount).toFixed(2)}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView>

            {/* Payment Method Actions Modal */}
            <Modal
                visible={showMethodModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowMethodModal(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowMethodModal(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <View style={styles.modalMethodInfo}>
                                {selectedMethod && (
                                    <>
                                        <View style={[styles.modalIcon, { backgroundColor: selectedMethod.bgColor }]}>
                                            <MaterialCommunityIcons
                                                name={selectedMethod.icon}
                                                size={24}
                                                color={selectedMethod.color}
                                            />
                                        </View>
                                        <View>
                                            <Text style={styles.modalMethodType}>{selectedMethod.type}</Text>
                                            <Text style={styles.modalMethodNumber}>{selectedMethod.number}</Text>
                                        </View>
                                    </>
                                )}
                            </View>
                        </View>

                        <View style={styles.modalActions}>
                            {selectedMethod && !selectedMethod.isDefault && (
                                <TouchableOpacity
                                    style={styles.modalAction}
                                    onPress={handleSetDefault}
                                >
                                    <Ionicons name="star" size={22} color="#FF9800" />
                                    <Text style={styles.modalActionText}>Set as Default</Text>
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity
                                style={[styles.modalAction, styles.modalActionDanger]}
                                onPress={handleRemove}
                            >
                                <Ionicons name="trash" size={22} color="#F44336" />
                                <Text style={[styles.modalActionText, styles.modalActionTextDanger]}>Remove Method</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.modalAction, styles.modalActionCancel]}
                                onPress={() => setShowMethodModal(false)}
                            >
                                <Text style={styles.modalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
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
    infoButton: {
        width: 32,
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
    balanceCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#E3F2FD',
    },
    balanceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    balanceLabel: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    walletIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    balanceAmount: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
    },
    addFundsButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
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
    addFundsText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
    },
    section: {
        marginBottom: 25,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    seeAllText: {
        fontSize: 14,
        color: '#29B6F6',
        fontWeight: '600',
    },
    paymentMethodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FAFAFA',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    paymentMethodLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    paymentIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    paymentMethodInfo: {
        flex: 1,
    },
    paymentMethodHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    paymentMethodType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    defaultBadge: {
        backgroundColor: '#FFF3E0',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#FFB74D',
    },
    defaultBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#F57C00',
    },
    paymentMethodNumber: {
        fontSize: 14,
        color: '#666',
        marginBottom: 6,
    },
    usageIndicators: {
        flexDirection: 'row',
        gap: 8,
    },
    usageTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
        gap: 4,
    },
    usageTagText: {
        fontSize: 11,
        color: '#666',
        fontWeight: '500',
    },
    addPaymentButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E8F5E9',
        padding: 16,
        borderRadius: 12,
        marginTop: 5,
        borderWidth: 1,
        borderColor: '#C8E6C9',
        borderStyle: 'dashed',
    },
    addPaymentText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#00C853',
        marginLeft: 8,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    activityIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    activityLeft: {
        flex: 1,
    },
    activityTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    activitySubtitle: {
        fontSize: 13,
        color: '#666',
        marginBottom: 2,
    },
    activityDate: {
        fontSize: 12,
        color: '#999',
    },
    activityAmount: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 20,
    },
    modalHeader: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    modalMethodInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    modalIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    modalMethodType: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    modalMethodNumber: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    modalActions: {
        paddingTop: 10,
    },
    modalAction: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    modalActionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        marginLeft: 12,
    },
    modalActionDanger: {
        backgroundColor: '#FFEBEE',
    },
    modalActionTextDanger: {
        color: '#F44336',
    },
    modalActionCancel: {
        justifyContent: 'center',
        borderBottomWidth: 0,
        marginTop: 10,
    },
    modalCancelText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666',
        textAlign: 'center',
    },
});
