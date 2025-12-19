import React, { createContext, useState, useContext } from 'react';

const WalletContext = createContext();

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) {
        throw new Error('useWallet must be used within WalletProvider');
    }
    return context;
};

export const WalletProvider = ({ children }) => {
    const [balance, setBalance] = useState(1540.68);
    const [rewardsPoints, setRewardsPoints] = useState(20000.00);
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: '1',
            type: 'GCash',
            number: '09123456789',
            icon: 'wallet',
            color: '#007DFF',
            bgColor: '#E3F2FD',
            isDefault: true,
            verified: true,
            canTopUp: true,
            canPay: true
        },
        {
            id: '2',
            type: 'Maya',
            number: '09234567890',
            icon: 'credit-card',
            color: '#00D632',
            bgColor: '#E8F5E9',
            isDefault: false,
            verified: true,
            canTopUp: true,
            canPay: true
        },
        {
            id: '3',
            type: 'VISA',
            number: '•••• 5789',
            icon: 'credit-card-outline',
            color: '#1A1F71',
            bgColor: '#F3E5F5',
            isDefault: false,
            verified: true,
            canTopUp: false,
            canPay: true
        },
    ]);

    const [recentActivity, setRecentActivity] = useState([
        {
            id: '1',
            title: 'Drone Delivery',
            subtitle: 'Package Delivery Service',
            date: 'Dec 25, 2025',
            amount: -850.00,
            type: 'delivery',
            icon: 'package-variant'
        },
        {
            id: '2',
            title: 'Aerial Photography',
            subtitle: 'Event Coverage',
            date: 'Dec 24, 2025',
            amount: -1500.00,
            type: 'photography',
            icon: 'camera'
        },
        {
            id: '3',
            title: 'Wallet Top-up',
            subtitle: 'GCash Payment',
            date: 'Dec 23, 2025',
            amount: 2000.00,
            type: 'topup',
            icon: 'plus-circle'
        },
    ]);

    const addFunds = (amount, method) => {
        const newBalance = balance + parseFloat(amount);
        setBalance(newBalance);

        const newActivity = {
            id: Date.now().toString(),
            title: 'Wallet Top-up',
            subtitle: `${method.type} Payment`,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: parseFloat(amount),
            type: 'topup',
            icon: 'plus-circle'
        };

        setRecentActivity([newActivity, ...recentActivity]);
    };

    const addPaymentMethod = (method) => {
        // Check if this payment type already exists
        const existingMethod = paymentMethods.find(m => m.type.toLowerCase() === method.type.toLowerCase());

        if (existingMethod) {
            return { success: false, message: `You already have a ${method.type} payment method added` };
        }

        const newMethod = {
            ...method,
            id: Date.now().toString(),
            verified: true,
            isDefault: false,
        };
        setPaymentMethods([...paymentMethods, newMethod]);
        return { success: true };
    };

    const removePaymentMethod = (methodId) => {
        setPaymentMethods(paymentMethods.filter(m => m.id !== methodId));
    };

    const setDefaultPaymentMethod = (methodId) => {
        setPaymentMethods(paymentMethods.map(m => ({
            ...m,
            isDefault: m.id === methodId
        })));
    };

    const redeemPoints = (points, cashValue) => {
        // Deduct points
        setRewardsPoints(rewardsPoints - points);

        // Add cash to balance
        setBalance(balance + cashValue);

        // Add transaction to history
        const newActivity = {
            id: Date.now().toString(),
            title: 'Points Redeemed',
            subtitle: `${points} points for ₱${cashValue}`,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: cashValue,
            type: 'redeem',
            icon: 'star-circle'
        };

        setRecentActivity([newActivity, ...recentActivity]);
    };

    const addActivity = (activity) => {
        setRecentActivity(prev => [activity, ...prev]);
    };

    return (
        <WalletContext.Provider value={{
            balance,
            rewardsPoints,
            paymentMethods,
            recentActivity,
            addFunds,
            addPaymentMethod,
            removePaymentMethod,
            setDefaultPaymentMethod,
            redeemPoints,
            addActivity,
        }}>
            {children}
        </WalletContext.Provider>
    );
};
