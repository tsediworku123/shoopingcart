import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Order, CartItem, Address, OrderContextType, OrderStatus } from '../types';

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from local storage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('zamazone_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error("Failed to parse orders from local storage", error);
      }
    }
  }, []);

  // Save orders to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('zamazone_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (items: CartItem[], total: number, address: Address) => {
    const date = new Date();
    // Simulate Prime delivery estimate (2 days) or Standard (5 days)
    const hasPrime = items.some(i => i.isPrime);
    const deliveryDays = hasPrime ? 2 : 5;
    const estimatedDelivery = new Date(date.setDate(date.getDate() + deliveryDays)).toLocaleDateString();

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      items: [...items],
      total,
      status: 'Ordered',
      shippingAddress: address,
      estimatedDelivery
    };
    
    setOrders(prev => [newOrder, ...prev]);
  };

  // Simulate the Fulfillment Process (Picking -> Packing -> Shipping)
  const simulateDelivery = (orderId: string) => {
    const statusSequence: OrderStatus[] = ['Ordered', 'Preparing', 'Shipped', 'Out for Delivery', 'Delivered'];
    
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex >= statusSequence.length) {
        clearInterval(interval);
        return;
      }

      setOrders(prevOrders => prevOrders.map(order => {
        if (order.id === orderId) {
          return { ...order, status: statusSequence[currentIndex] };
        }
        return order;
      }));

    }, 2000); // Change status every 2 seconds for demo purposes
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, simulateDelivery }}>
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