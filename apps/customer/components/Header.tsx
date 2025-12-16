'use client';

import React from 'react';
import { useCartStore } from '../store/cartStore';
import styles from './Header.module.css';

export const Header: React.FC = () => {
    const totalItems = useCartStore((state) => state.getTotalItems());

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <h1 className={styles.logoText}>Reality</h1>
                    <span className={styles.logoSubtext}>Groceries</span>
                </div>

                <nav className={styles.nav}>
                    <a href="/" className={styles.navLink}>
                        Home
                    </a>
                    <a href="/products" className={styles.navLink}>
                        Products
                    </a>
                    <a href="/subscription" className={styles.navLink}>
                        Subscription
                    </a>
                    <a href="/orders" className={styles.navLink}>
                        Orders
                    </a>
                </nav>

                <div className={styles.actions}>
                    <a href="/products" className={styles.searchButton} aria-label="Search">
                        🔍
                    </a>
                    <a href="/cart" className={styles.cartButton}>
                        <span className={styles.cartIcon}>🛒</span>
                        {totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span>}
                    </a>
                    <a href="/profile" className={styles.userButton} aria-label="User menu">
                        👤
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
