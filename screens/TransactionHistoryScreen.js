import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWallet } from '../context/WalletContext';

export default function TransactionHistoryScreen({ navigation }) {
    const { recentActivity } = useWallet();

    // Group activities by month/year for SectionList
    const groupedTransactions = React.useMemo(() => {
        const groups = {};
        recentActivity.forEach(activity => {
            const date = new Date(activity.date);
            const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            if (!groups[monthYear]) {
                groups[monthYear] = { title: monthYear, data: [] };
            }
            groups[monthYear].data.push({
                ...activity,
                description: activity.title,
                isCredit: activity.amount > 0,
                amount: (activity.amount > 0 ? '₱' : '-₱') + Math.abs(activity.amount).toFixed(2),
                icon: activity.icon === 'package-variant' ? 'drone' : activity.icon
            });
        });
        return Object.values(groups);
    }, [recentActivity]);

    const renderTransactionItem = ({ item }) => (
        <View style={styles.transactionItem}>
            <View style={[styles.iconContainer, { backgroundColor: item.isCredit ? '#E8F5E9' : '#FFEBEE' }]}>
                <MaterialCommunityIcons
                    name={item.icon}
                    size={24}
                    color={item.isCredit ? '#2E7D32' : '#C62828'}
                />
            </View>
            <View style={styles.detailsContainer}>
                <Text style={styles.description}>{item.description}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={styles.amountContainer}>
                <Text style={[styles.amount, { color: item.isCredit ? '#2E7D32' : '#C62828' }]}>
                    {item.amount}
                </Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F5F5F5', '#FFFFFF']}
                style={styles.background}
            />
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back" size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Transaction History</Text>
                    <View style={{ width: 24 }} />
                </View>

                {/* Balance Card (Optional, adds to financial feel) */}
                <View style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Total Spent (Dec)</Text>
                    <Text style={styles.balanceAmount}>₱ 5,483.00</Text>
                </View>

                {/* Transaction List */}
                <SectionList
                    sections={groupedTransactions}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderTransactionItem}
                    renderSectionHeader={({ section: { title } }) => (
                        <Text style={styles.sectionHeader}>{title}</Text>
                    )}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    stickySectionHeadersEnabled={false}
                />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5' },
    background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
    safeArea: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    balanceCard: {
        margin: 20,
        padding: 20,
        backgroundColor: '#29B6F6',
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    balanceLabel: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: 14,
        marginBottom: 4,
    },
    balanceAmount: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginTop: 20,
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    detailsContainer: {
        flex: 1,
    },
    description: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});
