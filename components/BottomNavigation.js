import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function BottomNavigation({ currentRoute = 'Home' }) {
    const navigation = useNavigation();

    const navItems = [
        {
            id: 'home',
            label: 'Home',
            icon: 'home',
            iconType: 'Ionicons',
            route: 'Home'
        },
        {
            id: 'services',
            label: 'Services',
            icon: 'quadcopter',
            iconType: 'MaterialCommunityIcons',
            route: 'Services'
        },
        {
            id: 'marketplace',
            label: 'Marketplace',
            icon: 'storefront',
            iconType: 'MaterialCommunityIcons',
            comingSoon: true
        },
    ];

    const handlePress = (item) => {
        if (item.comingSoon) {
            // Could show a toast or alert here
            return;
        }

        if (item.route) {
            navigation.navigate(item.route);
        }
    };

    const renderIcon = (item, isActive) => {
        const color = item.comingSoon ? '#999' : (isActive ? '#007AFF' : '#666');
        const size = 24;

        if (item.iconType === 'Ionicons') {
            return <Ionicons name={item.icon} size={size} color={color} />;
        } else {
            return <MaterialCommunityIcons name={item.icon} size={size} color={color} />;
        }
    };

    return (
        <View style={styles.container}>
            {navItems.map((item) => {
                const isActive = item.route === currentRoute;

                return (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.navItem}
                        onPress={() => handlePress(item)}
                        activeOpacity={item.comingSoon ? 1 : 0.7}
                    >
                        <View style={styles.iconContainer}>
                            {renderIcon(item, isActive)}
                            {item.comingSoon && (
                                <View style={styles.comingSoonBadge}>
                                    <Text style={styles.comingSoonText}>Soon</Text>
                                </View>
                            )}
                        </View>
                        <Text style={[
                            styles.label,
                            isActive && styles.activeLabel,
                            item.comingSoon && styles.disabledLabel
                        ]}>
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        backgroundColor: 'white',
        paddingVertical: 8,
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 10,
        zIndex: 1000,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    iconContainer: {
        position: 'relative',
        marginBottom: 4,
    },
    label: {
        fontSize: 11,
        color: '#666',
        fontWeight: '500',
    },
    activeLabel: {
        color: '#007AFF',
        fontWeight: '600',
    },
    disabledLabel: {
        color: '#999',
    },
    comingSoonBadge: {
        position: 'absolute',
        top: -4,
        right: -8,
        backgroundColor: '#FF3B30',
        paddingHorizontal: 4,
        paddingVertical: 1,
        borderRadius: 6,
    },
    comingSoonText: {
        color: 'white',
        fontSize: 7,
        fontWeight: 'bold',
    },
});
