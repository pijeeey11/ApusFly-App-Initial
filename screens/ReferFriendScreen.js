import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Clipboard, Alert, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ReferFriendScreen({ navigation }) {
    const referralCode = 'APUS1234';

    const handleShare = async (platform) => {
        const message = `Join ApusFly with my code ${referralCode} and get ₱100 off your first booking!`;

        try {
            if (platform === 'copy') {
                Clipboard.setString(referralCode);
                Alert.alert('Copied!', 'Referral code copied to clipboard');
                return;
            }

            await Share.share({
                message: message,
            });
        } catch (error) {
            console.log(error.message);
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
                        onPress={() => navigation.navigate('Home', { openDrawer: true })}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back-circle-outline" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Title on Blue Background */}
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Refer a Friend</Text>
                    <Text style={styles.subtitle}>
                        Invite your friends to ApusFly and earn rewards when they complete their first booking!
                    </Text>
                </View>

                {/* Illustration on Blue Background */}
                <View style={styles.illustrationContainer}>
                    <Image
                        source={require('../assets/refer-illustration.png')}
                        style={styles.illustration}
                        resizeMode="contain"
                    />
                </View>

                {/* White Content Card */}
                <View style={styles.contentCard}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Reward Box */}
                        <View style={styles.rewardBox}>
                            <Text style={styles.rewardTitle}>Get ₱100 Wallet Credit for Every Friend!</Text>
                            <Text style={styles.rewardSubtitle}>
                                Your friend also gets ₱100 off their first booking.
                            </Text>
                        </View>

                        {/* Referral Code */}
                        <View style={styles.codeSection}>
                            <Text style={styles.codeLabel}>Your Referral Code</Text>
                            <View style={styles.codeBox}>
                                <Text style={styles.codeText}>{referralCode}</Text>
                                <TouchableOpacity onPress={() => handleShare('copy')}>
                                    <Ionicons name="copy-outline" size={24} color="#000" />
                                </TouchableOpacity>
                            </View>
                            <Text style={styles.shareLabel}>Share this code with your friends.</Text>
                        </View>

                        {/* Share Buttons */}
                        <TouchableOpacity
                            style={[styles.shareButton, styles.facebookButton]}
                            onPress={() => handleShare('facebook')}
                        >
                            <FontAwesome name="facebook-square" size={20} color="#fff" />
                            <Text style={styles.shareButtonText}>Share via Facebook</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.shareButton, styles.messengerButton]}
                            onPress={() => handleShare('messenger')}
                        >
                            <FontAwesome name="facebook-messenger" size={20} color="#fff" />
                            <Text style={styles.shareButtonText}>Share via Messenger</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.shareButton, styles.instagramButton]}
                            onPress={() => handleShare('instagram')}
                        >
                            <FontAwesome name="instagram" size={20} color="#fff" />
                            <Text style={styles.shareButtonText}>Share via Instagram</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.shareButton, styles.emailButton]}
                            onPress={() => handleShare('email')}
                        >
                            <Ionicons name="mail" size={20} color="#fff" />
                            <Text style={styles.shareButtonText}>Share via Email</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.shareButton, styles.copyButton]}
                            onPress={() => handleShare('copy')}
                        >
                            <Ionicons name="link" size={20} color="#fff" />
                            <Text style={styles.shareButtonText}>Copy Link</Text>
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
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    backButton: {
        width: 28,
    },
    titleContainer: {
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
        lineHeight: 18,
    },
    illustrationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginBottom: -50,
    },
    illustration: {
        width: '100%',
        height: 180,
    },
    contentCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
        zIndex: 2,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    rewardBox: {
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        padding: 20,
        marginBottom: 24,
    },
    rewardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 8,
    },
    rewardSubtitle: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
        lineHeight: 18,
    },
    codeSection: {
        marginBottom: 24,
    },
    codeLabel: {
        fontSize: 13,
        color: '#666',
        marginBottom: 8,
    },
    codeBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        padding: 16,
        marginBottom: 8,
    },
    codeText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        letterSpacing: 1,
    },
    shareLabel: {
        fontSize: 12,
        color: '#999',
    },
    shareButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 8,
        marginBottom: 10,
        gap: 10,
    },
    shareButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    facebookButton: {
        backgroundColor: '#1877F2',
    },
    messengerButton: {
        backgroundColor: '#00B2FF',
    },
    instagramButton: {
        backgroundColor: '#FF6B6B',
    },
    emailButton: {
        backgroundColor: '#FF6B6B',
    },
    copyButton: {
        backgroundColor: '#9E9E9E',
    },
});
