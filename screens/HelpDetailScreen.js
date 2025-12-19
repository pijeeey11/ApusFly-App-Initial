import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HelpDetailScreen({ route, navigation }) {
    const { topic } = route.params;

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
                <View style={styles.contentCard}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Title */}
                        <Text style={styles.title}>{topic.title}</Text>

                        {/* Description */}
                        <Text style={styles.description}>{topic.description}</Text>

                        {/* Key Highlights */}
                        <Text style={styles.sectionTitle}>Key Highlights</Text>
                        <View style={styles.highlightsContainer}>
                            {topic.highlights.map((highlight, index) => (
                                <View key={index} style={styles.highlightItem}>
                                    <View style={styles.bulletPoint} />
                                    <Text style={styles.highlightText}>{highlight}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Still Need Help */}
                        <Text style={styles.sectionTitle}>Still need help?</Text>

                        <View style={styles.supportContainer}>
                            <TouchableOpacity
                                style={styles.supportButton}
                                onPress={() => navigation.navigate('ChatSupport')}
                            >
                                <Ionicons name="chatbubble-outline" size={20} color="#333" />
                                <Text style={styles.supportButtonText}>Chat with Support</Text>
                            </TouchableOpacity>

                            <View style={styles.divider} />

                            <TouchableOpacity
                                style={styles.supportButton}
                                onPress={() => navigation.navigate('EmailSupport')}
                            >
                                <Ionicons name="mail-outline" size={20} color="#333" />
                                <Text style={styles.supportButtonText}>Email Us</Text>
                            </TouchableOpacity>

                            <View style={styles.divider} />

                            <TouchableOpacity
                                style={styles.supportButton}
                                onPress={() => navigation.navigate('CallSupport')}
                            >
                                <Ionicons name="call-outline" size={20} color="#333" />
                                <Text style={styles.supportButtonText}>Call Support</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={{ height: 40 }} />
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
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    contentCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
        marginHorizontal: 10,
        marginBottom: 10,
        borderRadius: 30,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#444',
        lineHeight: 22,
        marginBottom: 20,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
        marginTop: 8,
    },
    highlightsContainer: {
        marginBottom: 32,
    },
    highlightItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    bulletPoint: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#000',
        marginRight: 10,
    },
    highlightText: {
        fontSize: 14,
        color: '#444',
    },
    supportContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    supportButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    supportButtonText: {
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
    },
});
