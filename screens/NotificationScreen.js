import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function InboxScreen({ navigation }) {
    const [activeTab, setActiveTab] = useState('Notifications');

    const notifications = [
        {
            id: '1',
            title: 'All Deliveries with FREE Insurance',
            date: 'Oct 28',
            description: 'From take-off hanggang drop-off, insured ang bawat delivery mo with no added costs!',
            unread: true,
        },
        {
            id: '2',
            title: 'ApusFly Coming Soon!',
            date: 'Oct 18',
            description: 'For Operators, Drones, and Users! ApusFly is the future and the next big thing.',
            unread: true,
        },
    ];

    const promotions = [
        {
            id: '1',
            title: 'Carry and events with our most affordable drones! Tap to learn more.',
            date: 'Oct 28, 2025',
            image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Cat image placeholder
            unread: true,
        },
        {
            id: '2',
            title: 'Earn MORE points with every delivery to redeem Bench e-vouchers!',
            date: 'Oct 23, 2025',
            image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            unread: true,
        },
        {
            id: '3',
            title: 'New Service Areas Added!',
            date: 'Oct 20, 2025',
            image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Cartoon dog plane placeholder
            unread: false,
        },
    ];

    const renderNotificationItem = ({ item }) => (
        <View style={styles.notificationItem}>
            <View style={styles.notificationHeader}>
                <View style={styles.titleRow}>
                    {item.unread && <View style={styles.greenDot} />}
                    <Text style={styles.notificationTitle}>{item.title}</Text>
                </View>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <Text style={styles.notificationDesc}>{item.description}</Text>
            <View style={styles.divider} />
        </View>
    );

    const renderPromotionItem = ({ item }) => (
        <View style={styles.promotionItem}>
            <Image source={{ uri: item.image }} style={styles.promoImage} />
            <View style={styles.promoContent}>
                <View style={styles.titleRow}>
                    {item.unread && <View style={styles.greenDot} />}
                    <Text style={styles.promoTitle}>{item.title}</Text>
                </View>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
        </View>
    );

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
                    <Text style={styles.headerTitle}>Inbox</Text>
                    <View style={{ width: 32 }} />
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'Notifications' && styles.activeTab]}
                        onPress={() => setActiveTab('Notifications')}
                    >
                        <Text style={[styles.tabText, activeTab === 'Notifications' && styles.activeTabText]}>Notifications</Text>
                        {activeTab === 'Notifications' && <View style={styles.activeLine} />}
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'Promotions' && styles.activeTab]}
                        onPress={() => setActiveTab('Promotions')}
                    >
                        <Text style={[styles.tabText, activeTab === 'Promotions' && styles.activeTabText]}>Promotions</Text>
                        {activeTab === 'Promotions' && <View style={styles.activeLine} />}
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    {activeTab === 'Notifications' ? (
                        <FlatList
                            data={notifications}
                            renderItem={renderNotificationItem}
                            keyExtractor={item => item.id}
                            contentContainerStyle={styles.listContent}
                            showsVerticalScrollIndicator={false}
                        />
                    ) : (
                        <FlatList
                            data={promotions}
                            renderItem={renderPromotionItem}
                            keyExtractor={item => item.id}
                            contentContainerStyle={styles.listContent}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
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
    tabsContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 15,
    },
    tabText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
    },
    activeTabText: {
        color: '#000',
        fontWeight: 'bold',
    },
    activeLine: {
        position: 'absolute',
        bottom: 0,
        width: '60%',
        height: 3,
        backgroundColor: '#00C853', // Green line
        borderRadius: 2,
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#fff', // White background for content area as per design
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 10,
        overflow: 'hidden',
    },
    listContent: {
        padding: 20,
    },
    // Notification Styles
    notificationItem: {
        marginBottom: 20,
    },
    notificationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 5,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#00C853',
        marginRight: 8,
        marginTop: 4,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    dateText: {
        fontSize: 12,
        color: '#666',
    },
    notificationDesc: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginLeft: 16, // Align with title
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginTop: 15,
        marginLeft: 16,
    },
    // Promotion Styles
    promotionItem: {
        marginBottom: 25,
    },
    promoImage: {
        width: '100%',
        height: 180,
        borderRadius: 15,
        marginBottom: 10,
    },
    promoContent: {
        paddingHorizontal: 5,
    },
    promoTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
        lineHeight: 22,
    },
});
