import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Animated,
    Dimensions,
    ScrollView,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.75; // Adjusted width based on image

export default function MenuDrawer({ visible, onClose, navigation }) {
    const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

    useEffect(() => {
        if (visible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: -DRAWER_WIDTH,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const handleNavigation = (screenName) => {
        onClose();
        setTimeout(() => {
            navigation.navigate(screenName);
        }, 300);
    };

    const menuItems = [
        { label: 'Order History', screen: 'OrderHistory' },
        { label: 'Wallet & Payments', screen: 'Wallet' },
        { label: 'Rewards', screen: 'Rewards' },
        { label: 'Refer a Friend', screen: 'ReferFriend' },
        { label: 'Service Areas', screen: 'ServiceAreas' },
        { label: 'Help Center', screen: 'Help' },
        { label: 'Settings', screen: 'Settings' },
    ];

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />
                <Animated.View
                    style={[
                        styles.drawer,
                        {
                            transform: [{ translateX: slideAnim }],
                        },
                    ]}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <SafeAreaView edges={['top']} style={styles.headerContent}>
                            <View style={styles.userInfo}>
                                <Image
                                    source={{ uri: 'https://i.pravatar.cc/150?img=11' }}
                                    style={styles.avatar}
                                />
                                <Text style={styles.userName}>Angelo Pallorific</Text>
                            </View>
                            <TouchableOpacity style={styles.themeToggle}>
                                <Ionicons name="moon" size={24} color="black" />
                            </TouchableOpacity>
                        </SafeAreaView>
                    </View>

                    {/* Menu Items */}
                    <ScrollView style={styles.menuList} contentContainerStyle={styles.menuListContent}>
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.menuItem}
                                onPress={() => handleNavigation(item.screen)}
                            >
                                <Text style={styles.menuLabel}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <View style={styles.divider} />
                        <Text style={styles.footerText}>Valenzuela City</Text>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    drawer: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: DRAWER_WIDTH,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: {
            width: 2,
            height: 0,
        },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        backgroundColor: '#E0F7FA', // Light blue background
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 10,
        borderWidth: 2,
        borderColor: 'white',
    },
    userName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#00C853', // Green color
    },
    themeToggle: {
        padding: 5,
    },
    menuList: {
        flex: 1,
        backgroundColor: 'white',
    },
    menuListContent: {
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    menuItem: {
        paddingVertical: 15,
    },
    menuLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    footer: {
        paddingBottom: 40,
        paddingHorizontal: 20,
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginBottom: 20,
    },
    footerText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#00C853', // Green color
    },
});
