'use client';

import React from 'react';
import Header from '../../components/Header';
import { Card, Button } from '@reality/ui';
import { useCartStore } from '../../store/cartStore';
import styles from './page.module.css';

export default function SubscriptionPage() {
    const { subscription } = useCartStore();

    // Mock subscription plans
    const plans = [
        {
            id: 'plan-weekly',
            name: 'Weekly Plan',
            duration: '7 days',
            price: 400,
            discount: 5,
            deliveriesPerDay: 1,
            features: [
                'Fresh milk every day for a week',
                '1 free delivery per day',
                '5% discount on plan',
                'Cancel anytime',
            ],
        },
        {
            id: 'plan-monthly',
            name: 'Monthly Plan',
            duration: '30 days',
            price: 1500,
            discount: 10,
            deliveriesPerDay: 1,
            features: [
                'Fresh milk every day for a month',
                '1 free delivery per day',
                '10% discount on plan',
                'Best value for regular customers',
                'Cancel anytime',
            ],
            recommended: true,
        },
        {
            id: 'plan-quarterly',
            name: 'Quarterly Plan',
            duration: '90 days',
            price: 4200,
            discount: 15,
            deliveriesPerDay: 1,
            features: [
                'Fresh milk every day for 3 months',
                '1 free delivery per day',
                '15% discount on plan',
                'Maximum savings',
                'Priority customer support',
                'Cancel anytime',
            ],
        },
    ];

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <h1 className={styles.title}>Subscription Plans</h1>

                    {subscription?.isActive && (
                        <Card padding="spacious" elevation="elevated" className={styles.currentPlan}>
                            <div className={styles.currentPlanHeader}>
                                <div>
                                    <h2 className={styles.currentPlanTitle}>Your Current Plan</h2>
                                    <p className={styles.currentPlanType}>{subscription.planType} Plan</p>
                                </div>
                                <span className={styles.activeBadge}>Active</span>
                            </div>

                            <div className={styles.planStats}>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Next Delivery</span>
                                    <span className={styles.statValue}>{subscription.nextDelivery}</span>
                                </div>

                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Free Deliveries Remaining</span>
                                    <span className={styles.statValue}>
                                        {subscription.freeDeliveriesRemaining} deliveries
                                    </span>
                                </div>
                            </div>

                            <div className={styles.planActions}>
                                <Button variant="ghost" size="medium">
                                    Pause Subscription
                                </Button>
                                <Button variant="ghost" size="medium" className={styles.cancelButton}>
                                    Cancel Subscription
                                </Button>
                            </div>
                        </Card>
                    )}

                    <section className={styles.plansSection}>
                        <h2 className={styles.sectionTitle}>
                            {subscription?.isActive ? 'Upgrade Your Plan' : 'Choose a Plan'}
                        </h2>

                        <div className={styles.plansGrid}>
                            {plans.map((plan) => (
                                <Card
                                    key={plan.id}
                                    padding="spacious"
                                    elevation={plan.recommended ? 'floating' : 'elevated'}
                                    className={`${styles.planCard} ${plan.recommended ? styles.recommendedPlan : ''}`}
                                >
                                    {plan.recommended && (
                                        <div className={styles.recommendedBadge}>Recommended</div>
                                    )}

                                    <h3 className={styles.planName}>{plan.name}</h3>
                                    <div className={styles.planPrice}>
                                        <span className={styles.currency}>₹</span>
                                        <span className={styles.amount}>{plan.price}</span>
                                        <span className={styles.duration}>/{plan.duration}</span>
                                    </div>

                                    <div className={styles.discountTag}>
                                        Save {plan.discount}%
                                    </div>

                                    <ul className={styles.featuresList}>
                                        {plan.features.map((feature, index) => (
                                            <li key={index} className={styles.feature}>
                                                <span className={styles.featureIcon}>✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        variant={plan.recommended ? 'primary' : 'secondary'}
                                        size="large"
                                        fullWidth
                                        className={styles.subscribeButton}
                                    >
                                        {subscription?.isActive ? 'Switch to This Plan' : 'Subscribe Now'}
                                    </Button>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section className={styles.benefitsSection}>
                        <h2 className={styles.sectionTitle}>Why Subscribe?</h2>

                        <div className={styles.benefitsGrid}>
                            <div className={styles.benefit}>
                                <div className={styles.benefitIcon}>🚚</div>
                                <h3>Free Daily Delivery</h3>
                                <p>Get one free delivery every day on all your groceries</p>
                            </div>

                            <div className={styles.benefit}>
                                <div className={styles.benefitIcon}>📦</div>
                                <h3>Bundle & Save</h3>
                                <p>Orders after 8 PM bundled with morning milk delivery</p>
                            </div>

                            <div className={styles.benefit}>
                                <div className={styles.benefitIcon}>💰</div>
                                <h3>Special Discounts</h3>
                                <p>Save up to 15% with quarterly subscription</p>
                            </div>

                            <div className={styles.benefit}>
                                <div className={styles.benefitIcon}>🔄</div>
                                <h3>Flexible Plans</h3>
                                <p>Pause or cancel anytime with no penalties</p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
