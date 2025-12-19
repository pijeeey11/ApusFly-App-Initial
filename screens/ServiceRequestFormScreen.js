import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ServiceRequestFormScreen({ navigation, route }) {
    const { service } = route.params;
    const [location, setLocation] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [preferences, setPreferences] = useState('');
    const [notes, setNotes] = useState('');

    const handleNext = () => {
        if (!location || !date || !time) {
            alert('Please fill in all required fields.');
            return;
        }

        navigation.navigate('FindingOperator', {
            service,
            requestDetails: {
                location,
                date,
                time,
                preferences,
                notes
            }
        });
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
                    <Text style={styles.headerTitle}>Request Service</Text>
                    <View style={{ width: 32 }} />
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                        {/* Service Summary */}
                        <View style={styles.serviceCard}>
                            <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}>
                                <MaterialCommunityIcons name={service.icon || 'quadcopter'} size={30} color="#00C853" />
                            </View>
                            <View>
                                <Text style={styles.serviceTitle}>{service.title}</Text>
                                <Text style={styles.servicePrice}>{service.price}</Text>
                            </View>
                        </View>

                        {/* Form Fields */}
                        <View style={styles.formSection}>
                            <Text style={styles.sectionTitle}>Location Details</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="location-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Where will the service take place?"
                                    value={location}
                                    onChangeText={setLocation}
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>

                        <View style={styles.formSection}>
                            <Text style={styles.sectionTitle}>Date & Time</Text>
                            <View style={styles.row}>
                                <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
                                    <Ionicons name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Date (e.g. Dec 25)"
                                        value={date}
                                        onChangeText={setDate}
                                        placeholderTextColor="#999"
                                    />
                                </View>
                                <View style={[styles.inputContainer, { flex: 1 }]}>
                                    <Ionicons name="time-outline" size={20} color="#666" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Time (e.g. 2:00 PM)"
                                        value={time}
                                        onChangeText={setTime}
                                        placeholderTextColor="#999"
                                    />
                                </View>
                            </View>
                        </View>

                        <View style={styles.formSection}>
                            <Text style={styles.sectionTitle}>Shooting Preferences</Text>
                            <View style={styles.inputContainer}>
                                <MaterialCommunityIcons name="camera-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="e.g. Cinematic, 4K, RAW..."
                                    value={preferences}
                                    onChangeText={setPreferences}
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>

                        <View style={styles.formSection}>
                            <Text style={styles.sectionTitle}>Additional Notes</Text>
                            <View style={[styles.inputContainer, { alignItems: 'flex-start', height: 100 }]}>
                                <Ionicons name="document-text-outline" size={20} color="#666" style={[styles.inputIcon, { marginTop: 12 }]} />
                                <TextInput
                                    style={[styles.input, { height: '100%', textAlignVertical: 'top', paddingTop: 12 }]}
                                    placeholder="Any specific instructions?"
                                    value={notes}
                                    onChangeText={setNotes}
                                    placeholderTextColor="#999"
                                    multiline
                                />
                            </View>
                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>

                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                        <Text style={styles.nextButtonText}>Next</Text>
                        <Ionicons name="arrow-forward" size={20} color="#fff" />
                    </TouchableOpacity>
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
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    serviceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    serviceTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    servicePrice: {
        fontSize: 14,
        color: '#00C853',
        fontWeight: '600',
        marginTop: 4,
    },
    formSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        height: 56,
    },
    inputIcon: {
        marginLeft: 16,
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        height: '100%',
    },
    row: {
        flexDirection: 'row',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    nextButton: {
        backgroundColor: '#00C853',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
});
