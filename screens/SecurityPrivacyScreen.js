import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function SecurityPrivacyScreen({ navigation }) {
    const [twoFactor, setTwoFactor] = useState(true);
    const [onlineStatus, setOnlineStatus] = useState(true);
    const [notifications, setNotifications] = useState(true);

    const renderSection = (title, items) => (
        <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={styles.sectionCard}>
                {items.map((item, index) => (
                    <View key={index}>
                        <TouchableOpacity
                            style={styles.itemRow}
                            onPress={item.onPress}
                            disabled={item.isToggle}
                        >
                            <Text style={styles.itemText}>{item.label}</Text>
                            {item.isToggle ? (
                                <Switch
                                    trackColor={{ false: "#767577", true: "#00C853" }}
                                    thumbColor={item.value ? "#fff" : "#f4f3f4"}
                                    ios_backgroundColor="#3e3e3e"
                                    onValueChange={item.onValueChange}
                                    value={item.value}
                                />
                            ) : (
                                <Ionicons name="chevron-forward" size={20} color="#666" />
                            )}
                        </TouchableOpacity>
                        {index < items.length - 1 && <View style={styles.divider} />}
                    </View>
                ))}
            </View>
        </View>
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

                {/* Title */}
                <Text style={styles.screenTitle}>Security & Privacy</Text>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {renderSection("Account Security", [
                        { label: "Change Password", onPress: () => navigation.navigate('ChangePassword') },
                        {
                            label: "Two Factor Authentication",
                            isToggle: true,
                            value: twoFactor,
                            onValueChange: setTwoFactor
                        },
                        { label: "Log-in Activity", onPress: () => navigation.navigate('LoginActivity') }
                    ])}

                    {renderSection("Privacy Settings", [
                        {
                            label: "Show Online Status",
                            isToggle: true,
                            value: onlineStatus,
                            onValueChange: setOnlineStatus
                        },
                        {
                            label: "Allow Notifications",
                            isToggle: true,
                            value: notifications,
                            onValueChange: setNotifications
                        },
                        { label: "Delete My Account", onPress: () => { } }
                    ])}

                    <View style={{ height: 40 }} />
                </ScrollView>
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

    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionContainer: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
        marginLeft: 4,
    },
    sectionCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingHorizontal: 16,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        // Shadow for Android
        elevation: 2,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    itemText: {
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
    },
});
