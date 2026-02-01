import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const savedOrders = localStorage.getItem('sokos_orders');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    }, []);

    const saveOrders = (newOrders) => {
        setOrders(newOrders);
        localStorage.setItem('sokos_orders', JSON.stringify(newOrders));
    };

    const createOrder = (orderData) => {
        const newOrder = {
            id: `ORD-${Date.now()}`,
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        const updatedOrders = [...orders, newOrder];
        saveOrders(updatedOrders);
        return newOrder;
    };

    const updateOrderStatus = (orderId, status) => {
        const updatedOrders = orders.map(order =>
            order.id === orderId
                ? { ...order, status, updatedAt: new Date().toISOString() }
                : order
        );
        saveOrders(updatedOrders);
    };

    const getOrdersByUser = (userId) => {
        return orders.filter(order => order.userId === userId);
    };

    const getOrderById = (orderId) => {
        return orders.find(order => order.id === orderId);
    };

    const getAllOrders = () => orders;

    return (
        <OrderContext.Provider value={{
            orders,
            createOrder,
            updateOrderStatus,
            getOrdersByUser,
            getOrderById,
            getAllOrders
        }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};
