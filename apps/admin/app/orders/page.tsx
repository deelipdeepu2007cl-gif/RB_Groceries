'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Card, Button } from '@reality/ui';
import { adminAPI } from '../../lib/api';
import styles from './page.module.css';

interface Order {
    id: string;
    orderNumber: string;
    customerName: string;
    total: number;
    status: string;
    createdAt: string;
    scheduledDeliveryTime: string;
}

const MOCK_ORDERS: Order[] = [
    {
        id: '1',
        orderNumber: 'ORD-20240001',
        customerName: 'Rajesh Kumar',
        total: 340,
        status: 'pending',
        createdAt: '2024-12-12T06:30:00Z',
        scheduledDeliveryTime: '2024-12-12T18:00:00Z',
    },
    {
        id: '2',
        orderNumber: 'ORD-20240002',
        customerName: 'Priya Sharma',
        total: 560,
        status: 'confirmed',
        createdAt: '2024-12-12T07:15:00Z',
        scheduledDeliveryTime: '2024-12-12T19:00:00Z',
    },
    {
        id: '3',
        orderNumber: 'ORD-20240003',
        customerName: 'Amit Patel',
        total: 220,
        status: 'out-for-delivery',
        createdAt: '2024-12-11T20:45:00Z',
        scheduledDeliveryTime: '2024-12-12T06:00:00Z',
    },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
    const [loading, setLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');

    const statusOptions = [
        { value: 'all', label: 'All Orders' },
        { value: 'pending', label: 'Pending' },
        { value: 'confirmed', label: 'Confirmed' },
        { value: 'out-for-delivery', label: 'Out for Delivery' },
        { value: 'delivered', label: 'Delivered' },
        { value: 'cancelled', label: 'Cancelled' },
    ];

    const getStatusColor = (status: string) => {
        const colors = {
            pending: '#f59e0b',
            confirmed: '#3b82f6',
            'out-for-delivery': '#8b5cf6',
            delivered: '#10b981',
            cancelled: '#ef4444',
        };
        return colors[status as keyof typeof colors] || '#6b7280';
    };

    const handleUpdateStatus = async (orderId: string, newStatus: string) => {
        try {
            await adminAPI.updateOrderStatus(orderId, newStatus);
            // Reload orders
            setOrders((prev) =>
                prev.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order))
            );
        } catch (error) {
            console.error('Failed to update order status');
        }
    };

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter((o) => o.status === filterStatus);

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Order Management</h1>
                        <p className={styles.subtitle}>View and manage all orders</p>
                    </div>
                    <Button variant="secondary">Export to CSV</Button>
                </div>

                {/* Filter Tabs */}
                <div className={styles.filterTabs}>
                    {statusOptions.map((option) => (
                        <button
                            key={option.value}
                            className={`${styles.filterTab} ${filterStatus === option.value ? styles.filterTabActive : ''}`}
                            onClick={() => setFilterStatus(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                {/* Orders Table */}
                <Card elevation="elevated" className={styles.tableCard}>
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Order Number</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Order Time</th>
                                    <th>Delivery Time</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map((order) => (
                                    <tr key={order.id}>
                                        <td className={styles.orderNumber}>{order.orderNumber}</td>
                                        <td>{order.customerName}</td>
                                        <td className={styles.total}>₹{order.total}</td>
                                        <td>
                                            <span
                                                className={styles.statusBadge}
                                                style={{
                                                    background: `${getStatusColor(order.status)}20`,
                                                    color: getStatusColor(order.status),
                                                }}
                                            >
                                                {order.status.replace('-', ' ')}
                                            </span>
                                        </td>
                                        <td className={styles.time}>
                                            {new Date(order.createdAt).toLocaleString('en-IN', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </td>
                                        <td className={styles.time}>
                                            {new Date(order.scheduledDeliveryTime).toLocaleString('en-IN', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button className={styles.actionButtonView}>View</button>
                                                {order.status === 'pending' && (
                                                    <button
                                                        className={styles.actionButtonConfirm}
                                                        onClick={() => handleUpdateStatus(order.id, 'confirmed')}
                                                    >
                                                        Confirm
                                                    </button>
                                                )}
                                                {order.status === 'confirmed' && (
                                                    <button
                                                        className={styles.actionButtonDispatch}
                                                        onClick={() => handleUpdateStatus(order.id, 'out-for-delivery')}
                                                    >
                                                        Dispatch
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredOrders.length === 0 && (
                        <div className={styles.emptyState}>
                            <p>No orders found for the selected filter</p>
                        </div>
                    )}
                </Card>
            </main>
        </div>
    );
}
