import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function DeliverySuccessScreen({ navigation, route }) {
    const { operator } = route.params || { operator: { name: 'John Doe' } };
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const fadeAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleConfirm = () => {
        navigation.navigate('Home');
    };

    const renderStars = () => {
        return (
            <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                        <Ionicons
                            name={star <= rating ? "star" : "star-outline"}
                            size={40}
                            color={star <= rating ? "#FFD700" : "#ccc"}
                        />
                    </TouchableOpacity>
                ))}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E3F2FD', '#BBDEFB', '#90CAF9']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea}>
                <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                    <View style={styles.successIconContainer}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="checkmark-done-circle" size={100} color="#00C853" />
                        </View>
                    </View>

                    <Text style={styles.successTitle}>Delivery Successful!</Text>
                    <Text style={styles.successSubtitle}>
                        Your package has been delivered safely by {operator.name}.
                    </Text>

                    <View style={styles.divider} />

                    <View style={styles.ratingCard}>
                        <Text style={styles.ratingTitle}>Rate your experience</Text>
                        {renderStars()}

                        <TextInput
                            style={styles.feedbackInput}
                            placeholder="Tell us about your experience..."
                            placeholderTextColor="#999"
                            multiline
                            value={feedback}
                            onChangeText={setFeedback}
                        />

                        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                            <Text style={styles.confirmButtonText}>Confirm & Return Home</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
    safeArea: { flex: 1 },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    successIconContainer: {
        marginBottom: 20,
    },
    iconCircle: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    successTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A237E',
        marginBottom: 10,
        textAlign: 'center',
    },
    successSubtitle: {
        fontSize: 16,
        color: '#455A64',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.1)',
        marginBottom: 30,
    },
    ratingCard: {
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    ratingTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 20,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    feedbackInput: {
        width: '100%',
        height: 100,
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 15,
        textAlignVertical: 'top',
        color: '#333',
        marginBottom: 24,
    },
    confirmButton: {
        backgroundColor: '#00C853',
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
