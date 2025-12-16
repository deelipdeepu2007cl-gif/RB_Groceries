'use client';

import React from 'react';
import { Button } from '@reality/ui';
import styles from './SubscriptionCard.module.css';

interface SubscriptionCardProps {
    nextDelivery: string;
    deliveriesRemaining: number;
    planType: string;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
    nextDelivery,
    deliveriesRemaining,
    planType,
}) => {
    return (
        <div className={styles.subscriptionCard}>
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Your Milk Subscription</h2>
                    <p className={styles.subtitle}>Fresh milk delivered every morning</p>
                </div>
                <span className={styles.badge}>{planType}</span>
            </div>

            <div className={styles.deliveryInfo}>
                <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>Next Delivery</div>
                    <div className={styles.infoValue}>{nextDelivery}</div>
                </div>
                <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>Free Deliveries Left</div>
                    <div className={styles.infoValue}>{deliveriesRemaining}</div>
                </div>
            </div>

            <div className={styles.actions}>
                <Button variant="primary" size="large" className={styles.actionButton}>
                    Order Now
                </Button>
                <Button variant="secondary" size="large" className={styles.actionButton}>
                    Manage Plan
                </Button>
            </div>
        </div>
    );
};

export default SubscriptionCard;
