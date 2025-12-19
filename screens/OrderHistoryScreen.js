import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDelivery } from '../context/DeliveryContext';

const { width } = Dimensions.get('window');

export default function OrderHistoryScreen({ navigation }) {
    const { orders } = useDelivery();
    const [selectedTab, setSelectedTab] = useState('Delivery');

    const tabs = ['Delivery', 'Aerial Photography', 'Commercial Filming', 'Mapping', 'Inspection'];

    const filteredOrders = orders.filter(order => order.category === selectedTab);

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E0F7FA', '#81D4FA', '#29B6F6']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.navigate('Home', { openDrawer: true })} style={styles.backButton}>
                        <Ionicons name="arrow-back-circle-outline" size={32} color="#000" />
                    </TouchableOpacity>
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>Your Order History</Text>
                        <Text style={styles.headerSubtitle}>Review your past sessions, flight logs and captured media.</Text>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContent}>
                        {tabs.map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                style={[styles.tab, selectedTab === tab && styles.activeTab]}
                                onPress={() => setSelectedTab(tab)}
                            >
                                <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>{tab}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* List */}
                <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
                    {filteredOrders.map((item) => (
                        <View key={item.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.dateText}>{item.date}</Text>
                            </View>
                            <View style={styles.cardBody}>
                                <Image source={{ uri: item.image }} style={styles.avatar} />
                                <View style={styles.cardInfo}>
                                    <View style={styles.nameRow}>
                                        <Text style={styles.nameText}>{item.name}</Text>
                                        <Text style={styles.priceText}>{item.price}</Text>
                                    </View>
                                    <View style={styles.ratingRow}>
                                        <MaterialIcons name="star" size={16} color="#FFD700" />
                                        <Text style={styles.ratingText}>{item.rating}</Text>
                                    </View>
                                    <Text style={styles.detailsText} numberOfLines={1}>{item.details}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                    <View style={{ height: 20 }} />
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
        paddingBottom: 20,
    },
    backButton: {
        marginBottom: 10,
    },
    headerTextContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#555',
        textAlign: 'center',
    },
    tabsContainer: {
        marginBottom: 20,
    },
    tabsContent: {
        paddingHorizontal: 20,
    },
    tab: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        marginRight: 10,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    activeTab: {
        backgroundColor: '#fff',
    },
    tabText: {
        fontSize: 14,
        color: '#555',
        fontWeight: '600',
    },
    activeTabText: {
        color: '#000',
    },
    listContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.6)', // Glassmorphism
        borderRadius: 20,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.8)',
    },
    cardHeader: {
        marginBottom: 10,
    },
    dateText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
    },
    cardBody: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
        borderWidth: 2,
        borderColor: '#fff',
    },
    cardInfo: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    nameText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    priceText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginLeft: 4,
    },
    detailsText: {
        fontSize: 12,
        color: '#555',
    },
});
