import React, { createContext, useState, useContext } from 'react';

const DeliveryContext = createContext();

export const DeliveryProvider = ({ children }) => {
    const [takeOffPoint, setTakeOffPoint] = useState(null);
    const [dropOffPoint, setDropOffPoint] = useState(null);
    const [selectedDrone, setSelectedDrone] = useState(null);
    const [orders, setOrders] = useState([
        {
            id: '1',
            date: 'Dec 25, 2025',
            name: 'Tampi Loopac',
            rating: '4.9',
            price: '₱ 483',
            details: 'From Olfu Valenzuela to Jollibee- Jeep',
            image: 'https://randomuser.me/api/portraits/men/1.jpg',
            category: 'Delivery'
        },
        {
            id: '2',
            date: 'Dec 23, 2025',
            name: 'Tampi Loopac',
            rating: '4.9',
            price: '₱ 367',
            details: 'From Sm Valenzuela to Olfu Valenzuela',
            image: 'https://randomuser.me/api/portraits/men/2.jpg',
            category: 'Delivery'
        }
    ]);

    const addOrder = (order) => {
        setOrders(prev => [order, ...prev]);
    };

    const resetDeliveryState = () => {
        setTakeOffPoint(null);
        setDropOffPoint(null);
        setSelectedDrone(null);
    };

    return (
        <DeliveryContext.Provider
            value={{
                takeOffPoint,
                setTakeOffPoint,
                dropOffPoint,
                setDropOffPoint,
                selectedDrone,
                setSelectedDrone,
                orders,
                addOrder,
                resetDeliveryState,
            }}
        >
            {children}
        </DeliveryContext.Provider>
    );
};

export const useDelivery = () => useContext(DeliveryContext);
