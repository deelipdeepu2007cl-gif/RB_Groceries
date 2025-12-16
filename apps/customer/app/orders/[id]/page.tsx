'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '../../../components/Header';
import { Button, Card } from '@reality/ui';
import { orderAPI } from '../../../lib/api';
import styles from './page.module.css';

export default function OrderDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            loadOrder(params.id as string);
        }
    }, [params.id]);

    const loadOrder = async (id: string) => {
        setLoading(true);
        try {
            const response = await orderAPI.getById(id);
            if (response.success && response.data) {
                setOrder(response.data);
            }
        } catch (error) {
            console.error('Failed to load order');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <>
                <Header />
                <div className={styles.loadingState}>
                    <div className={styles.spinner}>⏳</div>
                    <p>Loading order details...</p>
                </div>
            </>
        );
    }

    if (!order) {
        return (
            <>
                <Header />
                <div className={styles.errorState}>
                    <h2>Order not found</h2>
                    <Button onClick={() => router.push('/orders')}>Back to Orders</Button>
                </div>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <Button variant="ghost" className={styles.backButton} onClick={() => router.push('/orders')}>
                        ← Back to Orders
                    </Button>

                    <div className={styles.pageHeader}>
                        <h1 className={styles.title}>Order #{order.orderNumber}</h1>
                        <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                            {order.status}
                        </span>
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.leftColumn}>
                            {/* Items Card */}
                            <Card elevation="elevated" className={styles.card}>
                                <h2 className={styles.cardTitle}>Items</h2>
                                <div className={styles.itemsList}>
                                    {order.items?.map((item: any, index: number) => (
                                        <div key={index} className={styles.itemRow}>
                                            <div className={styles.itemInfo}>
                                                <span className={styles.itemName}>{item.productName}</span>
                                                <span className={styles.itemQuantity}>x{item.quantity}</span>
                                            </div>
                                            <span className={styles.itemPrice}>₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className={styles.totalRow}>
                                    <span>Total Amount</span>
                                    <span className={styles.totalValue}>₹{order.total}</span>
                                </div>
                            </Card>

                            {/* Delivery Info */}
                            <Card elevation="elevated" className={styles.card}>
                                <h2 className={styles.cardTitle}>Delivery Information</h2>
                                <div className={styles.infoRow}>
                                    <div className={styles.label}>Estimated Delivery</div>
                                    <div className={styles.value}>
                                        {new Date(order.scheduledDeliveryTime).toLocaleString()}
                                    </div>
                                </div>
                                <div className={styles.infoRow}>
                                    <div className={styles.label}>Address</div>
                                    <div className={styles.value}>
                                        {order.address?.street}, {order.address?.city}<br />
                                        {order.address?.postalCode}
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
