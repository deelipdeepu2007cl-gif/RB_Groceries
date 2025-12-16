'use client';

import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import { Button, Card, Input } from '@reality/ui';
import { userAPI } from '../../lib/api';
import { TEST_USER_ID } from '../../lib/constants';
import styles from './page.module.css';
import Link from 'next/link';

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [addresses, setAddresses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [userRes, addrRes] = await Promise.all([
                userAPI.getById(TEST_USER_ID),
                userAPI.getAddresses(TEST_USER_ID)
            ]);

            if (userRes.success) setUser(userRes.data);
            if (addrRes.success) setAddresses(addrRes.data);
        } catch (error) {
            console.error('Failed to load profile');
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
                    <p>Loading profile...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <h1 className={styles.title}>My Profile</h1>

                    <div className={styles.grid}>
                        {/* Personal Info */}
                        <Card elevation="elevated" className={styles.card}>
                            <h2 className={styles.cardTitle}>Personal Information</h2>
                            <div className={styles.fieldGroup}>
                                <div className={styles.field}>
                                    <label>Full Name</label>
                                    <div className={styles.value}>{user?.fullName}</div>
                                </div>
                                <div className={styles.field}>
                                    <label>Phone Number</label>
                                    <div className={styles.value}>{user?.phone}</div>
                                </div>
                                <div className={styles.field}>
                                    <label>Email</label>
                                    <div className={styles.value}>{user?.email}</div>
                                </div>
                            </div>
                            <Button variant="secondary" className={styles.editButton}>Edit Profile</Button>
                        </Card>

                        {/* Addresses */}
                        <Card elevation="elevated" className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}>Saved Addresses</h2>
                                <Link href="/profile/addresses/add">
                                    <Button variant="ghost" size="small">+ Add New</Button>
                                </Link>
                            </div>

                            <div className={styles.addressList}>
                                {addresses.map((addr) => (
                                    <div key={addr.id} className={styles.addressItem}>
                                        <div className={styles.addressIcon}>📍</div>
                                        <div className={styles.addressContent}>
                                            <div className={styles.addressLabel}>
                                                {addr.label}
                                                {addr.isDefault && <span className={styles.defaultBadge}>Default</span>}
                                            </div>
                                            <div className={styles.addressText}>
                                                {addr.addressLine1}, {addr.city} - {addr.postalCode}
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="small">Edit</Button>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Quick Actions */}
                        <Card elevation="elevated" className={styles.card}>
                            <h2 className={styles.cardTitle}>Account Settings</h2>
                            <div className={styles.actionList}>
                                <Link href="/orders" className={styles.actionLink}>
                                    <span>📦 My Orders</span>
                                    <span>→</span>
                                </Link>
                                <Link href="/subscription" className={styles.actionLink}>
                                    <span>📅 My Subscriptions</span>
                                    <span>→</span>
                                </Link>
                                <button className={styles.logoutButton}>
                                    <span>🚪 Logout</span>
                                </button>
                            </div>
                        </Card>
                    </div>
                </div>
            </main>
        </>
    );
}
