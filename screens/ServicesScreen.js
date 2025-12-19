import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ServicesScreen({ navigation, route }) {
    const { onServiceSelect } = route.params || {};

    const services = [
        { id: 'delivery', title: 'Delivery', icon: 'package-variant', color: '#007AFF' },
        { id: 'photography', title: 'Aerial Photography', icon: 'camera', color: '#FF2D55' },
        { id: 'filming', title: 'Commercial Filming', icon: 'video', color: '#5856D6' },
        { id: 'mapping', title: 'Mapping & Surveying', icon: 'map-marker-radius', color: '#FF9500' },
        { id: 'inspection', title: 'Inspection', icon: 'magnify-scan', color: '#34C759' },
        { id: 'training', title: 'Drone Training', icon: 'school', color: '#00C853', comingSoon: true },
        { id: 'repair', title: 'Drone Repair', icon: 'wrench', color: '#FF9500', comingSoon: true },
        { id: 'insurance', title: 'Drone Insurance', icon: 'shield-check', color: '#5856D6', comingSoon: true },
        { id: 'safety', title: 'Public Safety', icon: 'shield-alert', color: '#FF3B30', comingSoon: true },
    ];

    const handleServicePress = (serviceId) => {
        // Navigate to Service Detail for active services including Delivery
        const activeServices = ['delivery', 'photography', 'filming', 'mapping', 'inspection'];
        if (activeServices.includes(serviceId)) {
            const service = services.find(s => s.id === serviceId);
            navigation.navigate('ServiceDetail', { service });
            return;
        }

        if (onServiceSelect) {
            onServiceSelect(serviceId);
        }
        // navigation.goBack(); // Removed goBack to keep user in services flow unless selecting for bottom sheet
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
                    <Text style={styles.headerTitle}>Services</Text>
                    <View style={{ width: 32 }} />
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={styles.sectionTitle}>Choose a Service</Text>
                        <View style={styles.grid}>
                            {services.map((service) => (
                                <TouchableOpacity
                                    key={service.id}
                                    style={[styles.serviceCard, service.comingSoon && styles.disabledCard]}
                                    onPress={() => !service.comingSoon && handleServicePress(service.id)}
                                    activeOpacity={service.comingSoon ? 1 : 0.7}
                                >
                                    <View style={[styles.iconContainer, { backgroundColor: service.color + '20' }]}>
                                        <MaterialCommunityIcons
                                            name={service.icon}
                                            size={32}
                                            color={service.comingSoon ? '#999' : service.color}
                                        />
                                    </View>
                                    <Text style={[styles.serviceTitle, service.comingSoon && styles.disabledText]}>
                                        {service.title}
                                    </Text>
                                    {service.comingSoon && (
                                        <View style={styles.comingSoonBadge}>
                                            <Text style={styles.comingSoonText}>Coming Soon</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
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
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    serviceCard: {
        width: '48%',
        backgroundColor: '#f8f9fa',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    serviceTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
    },
    disabledCard: {
        opacity: 0.7,
        backgroundColor: '#f0f0f0',
    },
    disabledText: {
        color: '#999',
    },
    comingSoonBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#FF3B30',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    comingSoonText: {
        color: 'white',
        fontSize: 8,
        fontWeight: 'bold',
    },
});
