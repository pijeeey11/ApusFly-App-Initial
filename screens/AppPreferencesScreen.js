import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AppPreferencesScreen({ navigation }) {
    const [autoUpdate, setAutoUpdate] = useState(false);
    const [dataSaver, setDataSaver] = useState(false);
    const [hapticFeedback, setHapticFeedback] = useState(false);

    // Dropdown states
    const [themeExpanded, setThemeExpanded] = useState(false);
    const [languageExpanded, setLanguageExpanded] = useState(false);
    const [selectedTheme, setSelectedTheme] = useState('Light');
    const [selectedLanguage, setSelectedLanguage] = useState('English');

    const themes = ['Light', 'Dark', 'System Default'];
    const languages = ['English', 'Filipino', 'Cebuano'];

    const DropdownItem = ({ label, value, expanded, setExpanded, options, onSelect }) => (
        <View>
            <TouchableOpacity
                style={styles.itemWrapper}
                onPress={() => setExpanded(!expanded)}
            >
                <Text style={styles.itemLabel}>{label}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ marginRight: 8, color: '#666' }}>{value}</Text>
                    <Ionicons name={expanded ? "caret-up" : "caret-down"} size={16} color="#000" />
                </View>
            </TouchableOpacity>

            {expanded && (
                <View style={styles.dropdownOptions}>
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.optionItem}
                            onPress={() => {
                                onSelect(option);
                                setExpanded(false);
                            }}
                        >
                            <Text style={[
                                styles.optionText,
                                value === option && styles.selectedOptionText
                            ]}>
                                {option}
                            </Text>
                            {value === option && <Ionicons name="checkmark" size={16} color="#00C853" />}
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );

    const ToggleItem = ({ label, value, onValueChange }) => (
        <View style={styles.toggleItem}>
            <Text style={styles.itemLabel}>{label}</Text>
            <Switch
                trackColor={{ false: "#767577", true: "#00C853" }}
                thumbColor={value ? "#fff" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={onValueChange}
                value={value}
            />
        </View>
    );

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
                <View style={styles.card}>
                    <Text style={styles.title}>App Preferences</Text>

                    <View style={styles.listContainer}>
                        <Text style={styles.listTitle}>Preferences Options</Text>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <DropdownItem
                                label="App Theme"
                                value={selectedTheme}
                                expanded={themeExpanded}
                                setExpanded={setThemeExpanded}
                                options={themes}
                                onSelect={setSelectedTheme}
                            />
                            <View style={styles.divider} />

                            <DropdownItem
                                label="Language"
                                value={selectedLanguage}
                                expanded={languageExpanded}
                                setExpanded={setLanguageExpanded}
                                options={languages}
                                onSelect={setSelectedLanguage}
                            />
                            <View style={styles.divider} />

                            {/* Toggles */}
                            <ToggleItem
                                label="Auto Update"
                                value={autoUpdate}
                                onValueChange={setAutoUpdate}
                            />
                            <View style={styles.divider} />

                            <ToggleItem
                                label="Data Saver Mode"
                                value={dataSaver}
                                onValueChange={setDataSaver}
                            />
                            <View style={styles.divider} />

                            <ToggleItem
                                label="Haptic Feedback"
                                value={hapticFeedback}
                                onValueChange={setHapticFeedback}
                            />
                        </ScrollView>
                    </View>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },

    card: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        color: '#000'
    },
    listContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
    },
    listTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 20 },

    itemWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
    },
    toggleItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    itemLabel: { fontSize: 14, fontWeight: '500', color: '#000' },
    divider: { height: 1, backgroundColor: '#F0F0F0' },
    dropdownOptions: {
        backgroundColor: '#F9F9F9',
        borderRadius: 8,
        marginTop: 4,
        padding: 8,
    },
    optionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 8,
    },
    optionText: { fontSize: 14, color: '#333' },
    selectedOptionText: { color: '#00C853', fontWeight: 'bold' },
});
