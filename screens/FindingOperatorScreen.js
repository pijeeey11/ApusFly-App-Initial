import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function FindingOperatorScreen({ navigation, route }) {
    const { service, requestDetails } = route.params;

    useEffect(() => {
        // Simulate searching for an operator
        const timer = setTimeout(() => {
            // Found an operator! Navigate to ConfirmFlightDetails
            navigation.replace('ConfirmFlightDetails', {
                service: service.title,
                operator: {
                    operatorName: 'ApusFly Pro Team',
                    droneType: 'DJI Mavic 3 Cine',
                    rating: '5.0'
                },
                inputLocation: requestDetails.location,
                // Pass other details if needed
            });
        }, 3000); // 3 seconds delay

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E0F7FA', '#81D4FA', '#29B6F6']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    <View style={styles.pulseContainer}>
                        <MaterialCommunityIcons name="radar" size={100} color="#00C853" />
                    </View>

                    <Text style={styles.title}>Finding an Operator...</Text>
                    <Text style={styles.subtitle}>We are looking for the best pilot for your {service.title} request.</Text>

                    <View style={styles.detailsCard}>
                        <Text style={styles.detailText}>📍 {requestDetails.location}</Text>
                        <Text style={styles.detailText}>📅 {requestDetails.date} • {requestDetails.time}</Text>
                    </View>

                    <ActivityIndicator size="large" color="#00C853" style={styles.loader} />
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
    safeArea: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    content: {
        alignItems: 'center',
        padding: 40,
        width: '100%',
    },
    pulseContainer: {
        marginBottom: 40,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: 100,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 24,
    },
    detailsCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        width: '100%',
        alignItems: 'center',
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    detailText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 8,
        fontWeight: '500',
    },
    loader: {
        transform: [{ scale: 1.5 }],
    },
});
