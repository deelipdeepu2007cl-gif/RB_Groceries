'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { Card, Button } from '@reality/ui';
import { orderAPI } from '../../lib/api';
import { TEST_USER_ID } from '../../lib/constants';
import styles from './page.module.css';

interface Order {
    id: string;
    orderNumber: string;
    total: number;
    status: string;
    isBundled: boolean;
    scheduledDeliveryTime: string;
    deliveredAt: string | null;
    itemCount: number;
    address?: {
        street?: string;
        apartment?: string;
        city?: string;
        state?: string;
        postalCode?: string;
    };
    createdAt: string;
}

const MOCK_ORDERS: Order[] = [
    {
        id: '1',
        orderNumber: 'ORD-20240001',
        total: 240,
        status: 'delivered',
        isBundled: true,
        scheduledDeliveryTime: '2024-12-10T06:00:00',
        deliveredAt: '2024-12-10T06:15:00',
        itemCount: 3,
        address: {
            street: '123 Main Street',
            apartment: 'Apt 4B',
            city: 'Mumbai',
            state: 'Maharashtra',
            postalCode: '400001',
        },
        createdAt: '2024-12-09T21:30:00',
    },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [usingAPI, setUsingAPI] = useState(false);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setLoading(true);
        try {
            const response = await orderAPI.getAll(TEST_USER_ID);
            if (response.success && response.data) {
                setOrders(response.data);
                setUsingAPI(true);
            } else {
                setOrders(MOCK_ORDERS);
                setUsingAPI(false);
            }
        } catch (error) {
            console.log('API not available, using mock orders');
            setOrders(MOCK_ORDERS);
            setUsingAPI(false);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            pending: { label: 'Pending', class: styles.statusPending },
            confirmed: { label: 'Confirmed', class: styles.statusConfirmed },
            'out-for-delivery': { label: 'Out for Delivery', class: styles.statusDelivering },
            delivered: { label: 'Delivered', class: styles.statusDelivered },
            cancelled: { label: 'Cancelled', class: styles.statusCancelled },
        };

        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
        return <span className={`${styles.statusBadge} ${config.class}`}>{config.label}</span>;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <div className={styles.pageHeader}>
                        <h1 className={styles.title}>My Orders</h1>
                        {!usingAPI && <span className={styles.demoMode}>(Demo Mode)</span>}
                    </div>

                    {loading ? (
                        <div className={styles.loadingState}>
                            <div className={styles.spinner}>⏳</div>
                            <p>Loading orders...</p>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>📦</div>
                            <h2>No orders yet</h2>
                            <p>Start shopping to see your orders here</p>
                            <Button as="a" href="/products" variant="primary" size="large">
                                Browse Products
                            </Button>
                        </div>
                    ) : (
                        <div className={styles.ordersList}>
                            {orders.map((order) => (
                                <Card key={order.id} padding="spacious" elevation="elevated" className={styles.orderCard}>
                                    <div className={styles.orderHeader}>
                                        <div className={styles.orderInfo}>
                                            <h3 className={styles.orderNumber}>{order.orderNumber}</h3>
                                            <span className={styles.orderDate}>{formatDate(order.createdAt)}</span>
                                        </div>
                                        {getStatusBadge(order.status)}
                                    </div>

                                    <div className={styles.orderDetails}>
                                        <div className={styles.detailRow}>
                                            <span className={styles.detailLabel}>Items:</span>
                                            <span className={styles.detailValue}>{order.itemCount} item{order.itemCount !== 1 ? 's' : ''}</span>
                                        </div>

                                        <div className={styles.detailRow}>
                                            <span className={styles.detailLabel}>Total:</span>
                                            <span className={styles.detailValue}>₹{order.total.toFixed(2)}</span>
                                        </div>

                                        <div className={styles.detailRow}>
                                            <span className={styles.detailLabel}>Delivery:</span>
                                            <span className={styles.detailValue}>
                                                {formatDate(order.scheduledDeliveryTime)}
                                                {order.isBundled && <span className={styles.bundledTag}>Bundled</span>}
                                            </span>
                                        </div>

                                        <div className={styles.detailRow}>
                                            <span className={styles.detailLabel}>Address:</span>
                                            <span className={styles.detailValue}>
                                                {order.address?.street || 'N/A'}, {order.address?.city || ''}
                                            </span>
                                        </div>

                                        {order.deliveredAt && (
                                            <div className={styles.detailRow}>
                                                <span className={styles.detailLabel}>Delivered:</span>
                                                <span className={styles.detailValue}>{formatDate(order.deliveredAt)}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className={styles.orderActions}>
                                        <Button variant="ghost" size="medium" as="a" href={`/orders/${order.id}`}>
                                            View Details
                                        </Button>
                                        {order.status === 'delivered' && (
                                            <Button
                                                variant="primary"
                                                size="medium"
                                                onClick={() => {
                                                    // Simple reorder logic: Add all items to cart
                                                    // Note: In a real app, we'd loop through order.items and add them
                                                    // For now, let's redirect to products to shop again
                                                    window.location.href = '/products';
                                                }}
                                            >
                                                Buy Again
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
