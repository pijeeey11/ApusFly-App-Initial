import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ServiceDetailScreen({ navigation, route }) {
    const { service } = route.params;

    // Mock Data based on service type
    const getServiceData = (serviceType) => {
        switch (serviceType) {
            case 'delivery':
                return {
                    title: 'Drone Delivery',
                    icon: 'package-variant',
                    description: 'Fast, secure, and eco-friendly drone delivery for your packages. Skip the traffic and get your items delivered in minutes.',
                    features: ['Instant Delivery', 'Real-time Tracking', 'Secure Payload', 'Eco-friendly'],
                    price: 'Starts at ₱ 150',
                    image: require('../assets/icon.png')
                };
            case 'photography':
                return {
                    title: 'Aerial Photography',
                    icon: 'camera',
                    description: 'Capture stunning high-resolution aerial photos for real estate, events, or landscapes. Our professional drone operators ensure the perfect shot from every angle.',
                    features: ['4K Resolution', 'RAW Format Available', 'Professional Editing', '30-min Flight Time'],
                    price: '₱ 5,000',
                    image: require('../assets/icon.png') // Placeholder
                };
            case 'filming':
                return {
                    title: 'Commercial Filming',
                    icon: 'video',
                    description: 'Cinematic drone footage for commercials, movies, and promotional videos. Smooth, stable, and dynamic shots to elevate your production value.',
                    features: ['4K/60fps Video', 'Cinematic Color Grading', 'Dual Operator Option', '1-hour Flight Time'],
                    price: '₱ 12,500',
                    image: require('../assets/icon.png')
                };
            case 'mapping':
                return {
                    title: 'Mapping & Surveying',
                    icon: 'map-marker-radius',
                    description: 'Precise 2D and 3D mapping for construction, agriculture, and urban planning. Get accurate topographical data and orthomosaics.',
                    features: ['High Precision GPS', '3D Modeling', 'Orthomosaic Maps', 'Data Analysis Report'],
                    price: '₱ 15,000',
                    image: require('../assets/icon.png')
                };
            case 'inspection':
                return {
                    title: 'Inspection',
                    icon: 'magnify-scan',
                    description: 'Safe and efficient visual inspections for towers, bridges, roofs, and solar panels. Identify issues without risking human safety.',
                    features: ['Thermal Imaging', 'High Zoom Camera', 'Detailed Report', 'Live Video Feed'],
                    price: '₱ 8,000',
                    image: require('../assets/icon.png')
                };
            default:
                return {
                    title: 'Service',
                    icon: 'quadcopter',
                    description: 'Professional drone services tailored to your needs.',
                    features: [],
                    price: 'Contact for Quote',
                    image: require('../assets/icon.png')
                };
        }
    };

    const data = getServiceData(service.id);

    const handleBookNow = () => {
        if (service.id === 'delivery') {
            // Navigate to the Map for Delivery
            navigation.navigate('Delivery');
        } else {
            // Navigate to the Request Form for other services
            navigation.navigate('ServiceRequestForm', { service: data });
        }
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
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    {/* Hero Section */}
                    <View style={styles.heroContainer}>
                        <View style={styles.iconCircle}>
                            <MaterialCommunityIcons name={data.icon} size={60} color="#00C853" />
                        </View>
                        <Text style={styles.title}>{data.title}</Text>
                        <Text style={styles.price}>{data.price}</Text>
                        <Text style={styles.perSession}>per session</Text>
                    </View>

                    {/* Description */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>About this Service</Text>
                        <Text style={styles.description}>{data.description}</Text>
                    </View>

                    {/* Features */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>What's Included</Text>
                        {data.features.map((feature, index) => (
                            <View key={index} style={styles.featureRow}>
                                <Ionicons name="checkmark-circle" size={20} color="#00C853" />
                                <Text style={styles.featureText}>{feature}</Text>
                            </View>
                        ))}
                    </View>

                </ScrollView>

                {/* Footer Button */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
                        <Text style={styles.bookButtonText}>Book Now</Text>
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
        paddingHorizontal: 20,
        paddingTop: 10,
        zIndex: 10,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    heroContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
        textAlign: 'center',
    },
    price: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#00C853',
    },
    perSession: {
        fontSize: 14,
        color: '#666',
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 20,
        padding: 24,
        marginHorizontal: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: '#555',
        lineHeight: 24,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureText: {
        fontSize: 15,
        color: '#333',
        marginLeft: 12,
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
    bookButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
