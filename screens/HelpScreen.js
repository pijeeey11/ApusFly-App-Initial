import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HelpScreen({ navigation }) {
    const faqItems = [
        {
            title: "What is ApusFly?",
            description: "ApusFly is an on-demand drone service platform built to connect people, businesses and governments to licensed drone pilots instantly. We make the sky work for you.",
            highlights: [
                "Licensed drone pilots",
                "Soon to be nationwide availability",
                "Easy online booking",
                "Real-time tracking"
            ]
        },
        {
            title: "What services do you offer?",
            description: "From aerial mapping and inspections to filmmaking, agriculture, emergency response and drone deliveries we cover it all. If it can be done by drone, we do it.",
            highlights: [
                "Aerial Photography & Videography",
                "Fast & Secure Delivery",
                "Agricultural Spraying & Mapping",
                "Infrastructure Inspection",
                "Emergency Response Support"
            ]
        },
        {
            title: "How do I book a drone service?",
            description: "Just like you book a ride. Just tap, schedule and fly. Our platform connects you to the right pilot for the mission fast, simple and seamless.",
            highlights: [
                "Download the ApusFly App",
                "Select your desired service",
                "Set location and time",
                "Confirm and pay securely",
                "Track your pilot in real-time"
            ]
        },
        {
            title: "Who are your drone pilots?",
            description: "Certified, trained and mission-ready. Every ApusFly pilot is licensed and equipped to deliver safe, precise and professional service.",
            highlights: [
                "CAAP Certified Pilots",
                "Professional & Experienced",
                "Background Checked",
                "Safety First Approach",
                "Equipped with latest tech"
            ]
        },
        {
            title: "Is ApusFly available in my area?",
            description: "We are rapidly expanding our service areas. Currently, we operate in select cities but are working hard to bring ApusFly to your location soon.",
            highlights: [
                "Check Service Areas in App",
                "Expanding Nationwide",
                "Notify Me Feature Available",
                "Community Driven Expansion"
            ]
        },
        {
            title: "Bookings and Payments",
            description: "Manage your bookings and payments easily through the app. We support various payment methods for your convenience.",
            highlights: [
                "Secure Payment Gateway",
                "Multiple Payment Options",
                "Transparent Pricing",
                "Easy Cancellation Policy"
            ]
        },
        {
            title: "Account and Security",
            description: "Your account security is our top priority. Learn how we protect your data and ensure a safe experience.",
            highlights: [
                "Data Encryption",
                "Secure Login",
                "Privacy Protection",
                "24/7 Account Support"
            ]
        }
    ];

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

                    <View style={styles.titleContainer}>
                        <Text style={styles.headerTitle}>Help Center</Text>
                        <Text style={styles.headerSubtitle}>Find answers to reach out for help.</Text>
                    </View>
                </View>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Search Bar */}
                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search help topics..."
                            placeholderTextColor="#999"
                        />
                    </View>

                    {/* FAQ Section */}
                    <View style={styles.sectionContainer}>
                        {faqItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.listItem,
                                    index === faqItems.length - 1 && styles.lastListItem
                                ]}
                                onPress={() => navigation.navigate('HelpDetail', { topic: item })}
                            >
                                <Text style={styles.listItemText}>{item.title}</Text>
                                <Ionicons name="chevron-forward" size={20} color="#666" />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Support Section */}
                    <View style={styles.sectionContainer}>
                        <TouchableOpacity
                            style={styles.listItem}
                            onPress={() => navigation.navigate('ChatSupport')}
                        >
                            <View style={styles.supportItemContent}>
                                <Ionicons name="chatbubble-outline" size={24} color="#333" style={styles.supportIcon} />
                                <Text style={styles.listItemText}>Chat with Support</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.listItem}
                            onPress={() => navigation.navigate('EmailSupport')}
                        >
                            <View style={styles.supportItemContent}>
                                <Ionicons name="mail-outline" size={24} color="#333" style={styles.supportIcon} />
                                <Text style={styles.listItemText}>Email Us</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.listItem, styles.lastListItem]}
                            onPress={() => navigation.navigate('CallSupport')}
                        >
                            <View style={styles.supportItemContent}>
                                <Ionicons name="call-outline" size={24} color="#333" style={styles.supportIcon} />
                                <Text style={styles.listItemText}>Call Support</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>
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
        position: 'absolute',
        left: 20,
        top: 10,
        zIndex: 1,
    },
    titleContainer: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#666',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 20,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#000',
    },
    sectionContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    lastListItem: {
        borderBottomWidth: 0,
    },
    listItemText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    supportItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    supportIcon: {
        marginRight: 12,
    },
});
