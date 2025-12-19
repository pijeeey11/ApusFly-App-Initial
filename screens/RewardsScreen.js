import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWallet } from '../context/WalletContext';

export default function RewardsScreen({ navigation }) {
    const { rewardsPoints, redeemPoints } = useWallet();
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedReward, setSelectedReward] = useState(null);

    const rewards = [
        {
            id: '1',
            title: 'Redeem 1000 points for ₱50',
            points: 1000,
            cashValue: 50,
            icon: 'quadcopter',
            color: '#29B6F6',
            bgColor: '#E3F2FD',
            available: true,
        },
        {
            id: '2',
            title: 'Redeem 2000 points for ₱100',
            points: 2000,
            cashValue: 100,
            icon: 'camera',
            color: '#FF9800',
            bgColor: '#FFF3E0',
            available: true,
        },
        {
            id: '3',
            title: 'Premium Membership',
            subtitle: 'Coming Soon',
            icon: 'crown',
            color: '#FFD700',
            bgColor: '#FFFDE7',
            available: false,
        },
        {
            id: '4',
            title: 'Exclusive Merch',
            subtitle: 'Coming Soon',
            icon: 'tshirt-crew',
            color: '#E91E63',
            bgColor: '#FCE4EC',
            available: false,
        },
    ];

    const handleRedeemNow = (reward) => {
        if (!reward.available) {
            Alert.alert('Coming Soon', 'This reward will be available soon!');
            return;
        }

        if (rewardsPoints < reward.points) {
            Alert.alert('Insufficient Points', `You need ${reward.points} points to redeem this reward. You currently have ${rewardsPoints.toFixed(2)} points.`);
            return;
        }
        setSelectedReward(reward);
        setShowConfirmModal(true);
    };

    const handleConfirmRedeem = () => {
        setShowConfirmModal(false);

        // Redeem the points
        redeemPoints(selectedReward.points, selectedReward.cashValue);

        // Show success modal
        Alert.alert(
            'Reward Redeemed Successfully!',
            `₱${selectedReward.cashValue} has been added to your ApusFly Wallet!`,
            [
                {
                    text: 'Go to Wallet',
                    onPress: () => navigation.navigate('Wallet')
                },
                {
                    text: 'Go Back',
                    style: 'cancel'
                }
            ]
        );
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
                        onPress={() => navigation.navigate('Home', { openDrawer: true })}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Title */}
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Rewards</Text>
                    <Text style={styles.subtitle}>
                        Earn points and redeem exclusive ApusFly perks.
                    </Text>
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Points Card */}
                        <View style={styles.pointsCard}>
                            <Text style={styles.pointsLabel}>Your Points</Text>
                            <Text style={styles.pointsValue}>₱ {rewardsPoints.toFixed(2)}</Text>
                        </View>

                        {/* Available Rewards */}
                        <Text style={styles.sectionTitle}>Available Rewards</Text>

                        <View style={styles.rewardsGrid}>
                            {rewards.map((reward) => (
                                <TouchableOpacity
                                    key={reward.id}
                                    style={styles.rewardCard}
                                    onPress={() => handleRedeemNow(reward)}
                                >
                                    {!reward.available && (
                                        <View style={styles.comingSoonBadge}>
                                            <Text style={styles.comingSoonText}>Coming Soon</Text>
                                        </View>
                                    )}
                                    <View style={[styles.rewardIcon, { backgroundColor: reward.bgColor }]}>
                                        <MaterialCommunityIcons
                                            name={reward.icon}
                                            size={40}
                                            color={reward.color}
                                        />
                                    </View>
                                    <Text style={styles.rewardTitle}>{reward.title}</Text>
                                    {reward.available && (
                                        <Text style={styles.rewardPoints}>{reward.points} pts</Text>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* How to Earn Points */}
                        <Text style={styles.sectionTitle}>How to Earn Points</Text>

                        <View style={styles.earnList}>
                            <View style={styles.earnItem}>
                                <View style={styles.earnBullet} />
                                <Text style={styles.earnText}>Book an aerial flight</Text>
                                <MaterialCommunityIcons name="quadcopter" size={24} color="#29B6F6" style={styles.earnIcon} />
                            </View>
                            <View style={styles.earnItem}>
                                <View style={styles.earnBullet} />
                                <Text style={styles.earnText}>Complete a delivery</Text>
                                <MaterialCommunityIcons name="package-variant" size={24} color="#29B6F6" style={styles.earnIcon} />
                            </View>
                            <View style={styles.earnItem}>
                                <View style={styles.earnBullet} />
                                <Text style={styles.earnText}>Rate your operator</Text>
                                <MaterialCommunityIcons name="star" size={24} color="#29B6F6" style={styles.earnIcon} />
                            </View>
                            <View style={styles.earnItem}>
                                <View style={styles.earnBullet} />
                                <Text style={styles.earnText}>Refer a friend</Text>
                                <MaterialCommunityIcons name="account-multiple" size={24} color="#29B6F6" style={styles.earnIcon} />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView>

            {/* Confirmation Modal */}
            <Modal
                visible={showConfirmModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowConfirmModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.confirmModal}>
                        <Text style={styles.confirmTitle}>Available Rewards</Text>
                        <Text style={styles.confirmMessage}>
                            Redeem {selectedReward?.points} points for ₱{selectedReward?.cashValue}
                        </Text>
                        <Text style={styles.confirmSubtext}>
                            This will be added to your ApusFly Wallet.
                        </Text>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.confirmButton}
                                onPress={handleConfirmRedeem}
                            >
                                <Text style={styles.confirmButtonText}>Confirm</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setShowConfirmModal(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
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
    titleContainer: {
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
    },
    contentContainer: {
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
        padding: 20,
    },
    pointsCard: {
        backgroundColor: '#E3F2FD',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
    },
    pointsLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    pointsValue: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#000',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
    },
    rewardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24,
    },
    rewardCard: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        position: 'relative',
    },
    comingSoonBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#00C853',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        transform: [{ rotate: '15deg' }],
        zIndex: 1,
    },
    comingSoonText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    rewardIcon: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    rewardTitle: {
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
        marginBottom: 8,
        minHeight: 32,
    },
    rewardPoints: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#29B6F6',
    },
    earnList: {
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
    },
    earnItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    earnBullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#000',
        marginRight: 12,
    },
    earnText: {
        flex: 1,
        fontSize: 14,
        color: '#333',
    },
    earnIcon: {
        marginLeft: 8,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    confirmModal: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 350,
        alignItems: 'center',
    },
    confirmTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
    },
    confirmMessage: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginBottom: 8,
    },
    confirmSubtext: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
    },
    modalButtons: {
        width: '100%',
        gap: 12,
    },
    confirmButton: {
        backgroundColor: '#00C853',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    cancelButton: {
        backgroundColor: '#E0E0E0',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#666',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
