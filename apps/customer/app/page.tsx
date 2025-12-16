'use client';

import React from 'react';
import SubscriptionCard from '../components/SubscriptionCard';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import { useCartStore } from '../store/cartStore';
import styles from './page.module.css';

export default function Home() {
    const addItem = useCartStore((state) => state.addItem);

    // Sample products data
    const featuredProducts = [
        {
            id: '1',
            name: 'Fresh Whole Milk',
            description: 'Premium full-fat milk delivered fresh every morning',
            price: 60,
            unit: 'liter',
            category: 'Milk & Dairy',
            imageUrl: '/images/milk-bottle.jpg',
            badge: 'Bestseller',
        },
        {
            id: '2',
            name: 'Organic Vegetables',
            description: 'Farm-fresh organic vegetables, handpicked daily',
            price: 120,
            unit: 'kg',
            category: 'Vegetables',
            imageUrl: '/images/vegetables.jpg',
            badge: 'Fresh',
        },
        {
            id: '3',
            name: 'Premium Yogurt',
            description: 'Creamy Greek yogurt made from fresh milk',
            price: 80,
            unit: '500g',
            category: 'Milk & Dairy',
            imageUrl: '/images/dairy.jpg',
        },
        {
            id: '4',
            name: 'Farm Eggs',
            description: 'Free-range eggs from local farms',
            price: 90,
            unit: 'dozen',
            category: 'Daily Essentials',
            imageUrl: '/images/milk-bottle.jpg',
        },
    ];

    const handleAddToCart = (productId: string) => {
        const product = featuredProducts.find((p) => p.id === productId);
        if (product) {
            addItem({
                id: productId,
                productId: productId,
                name: product.name,
                price: product.price,
                unit: product.unit,
                imageUrl: product.imageUrl,
                category: product.category,
            });
        }
    };


    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className="container">
                        <h1 className={styles.heroTitle}>
                            Fresh Milk & Groceries
                            <br />
                            <span className={styles.heroAccent}>Delivered Daily</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Subscribe for daily milk delivery and enjoy one free delivery per day on all your groceries
                        </p>
                    </div>
                </section>

                <div className="container">
                    {/* Subscription Card */}
                    <section className={styles.subscriptionSection}>
                        <SubscriptionCard
                            nextDelivery="Tomorrow, 6:00 AM"
                            deliveriesRemaining={25}
                            planType="Monthly"
                        />
                    </section>

                    {/* Featured Products */}
                    <section className={styles.productsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Featured Products</h2>
                            <a href="/products" className={styles.viewAll}>
                                View All →
                            </a>
                        </div>

                        <div className={styles.productGrid}>
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} {...product} onAddToCart={handleAddToCart} />
                            ))}
                        </div>
                    </section>

                    {/* Categories Quick Access */}
                    <section className={styles.categoriesSection}>
                        <h2 className={styles.sectionTitle}>Shop by Category</h2>
                        <div className={styles.categoryGrid}>
                            <div className={styles.categoryCard}>
                                <div className={styles.categoryIcon}>🥛</div>
                                <h3>Milk & Dairy</h3>
                            </div>
                            <div className={styles.categoryCard}>
                                <div className={styles.categoryIcon}>🥬</div>
                                <h3>Vegetables</h3>
                            </div>
                            <div className={styles.categoryCard}>
                                <div className={styles.categoryIcon}>🍎</div>
                                <h3>Fruits</h3>
                            </div>
                            <div className={styles.categoryCard}>
                                <div className={styles.categoryIcon}>🍞</div>
                                <h3>Bakery</h3>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
