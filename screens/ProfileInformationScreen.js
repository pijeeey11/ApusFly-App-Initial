import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileInformationScreen({ navigation }) {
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

                {/* Content Card */}
                <View style={styles.card}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.title}>Profile Information</Text>

                        {/* Avatar Section */}
                        <View style={styles.avatarSection}>
                            <View style={styles.avatarContainer}>
                                <Image
                                    source={require('../assets/icon.png')} // Placeholder for user image
                                    style={styles.avatar}
                                />
                            </View>
                            <Text style={styles.userName}>Angelo Pallorific</Text>
                            <Text style={styles.userEmail}>angelo.pallorific@gmail.com</Text>

                            <TouchableOpacity style={styles.changePhotoButton}>
                                <Ionicons name="camera-outline" size={16} color="#00C853" />
                                <Text style={styles.changePhotoText}>Change Photo</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Info Form */}
                        <View style={styles.formContainer}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Full Name</Text>
                                <TextInput
                                    style={styles.input}
                                    value="Angelo Pallorific"
                                    editable={false}
                                />
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Email Address</Text>
                                <TextInput
                                    style={styles.input}
                                    value="angelo.pallorific@gmail.com"
                                    editable={false}
                                />
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Phone Number</Text>
                                <TextInput
                                    style={styles.input}
                                    value="+63 912 345 6798"
                                    editable={false}
                                />
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Address</Text>
                                <TextInput
                                    style={[styles.input, styles.multilineInput]}
                                    value="1234 Elm Street, North Caloocan, Metro Manila"
                                    multiline
                                    editable={false}
                                />
                            </View>
                        </View>

                        <View style={{ height: 40 }} />
                    </ScrollView>
                </View>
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
        paddingBottom: 20,
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },

    card: {
        flex: 1,
        backgroundColor: '#fff',
        margin: 20,
        borderRadius: 20,
        padding: 24,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        // Shadow for Android
        elevation: 3,
    },
    title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },

    avatarSection: { alignItems: 'center', marginBottom: 30 },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#00C853', // Green border
        overflow: 'hidden',
        marginBottom: 12,
    },
    avatar: { width: '100%', height: '100%' },
    userName: { fontSize: 18, fontWeight: 'bold', color: '#000', marginBottom: 4 },
    userEmail: { fontSize: 13, color: '#666', marginBottom: 12 },
    changePhotoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    changePhotoText: { color: '#00C853', fontWeight: 'bold', fontSize: 14 },

    formContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        padding: 16,
    },
    inputGroup: { paddingVertical: 8 },
    label: { fontSize: 12, color: '#999', marginBottom: 4 },
    input: {
        fontSize: 15,
        color: '#000',
        fontWeight: '500',
        padding: 0,
    },
    multilineInput: {
        lineHeight: 20,
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 8,
    },
});
