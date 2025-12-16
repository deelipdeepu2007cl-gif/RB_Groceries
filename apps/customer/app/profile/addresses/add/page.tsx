'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../../../components/Header'; // Adjusted import path
import { Button, Card, Input } from '@reality/ui';
import styles from './page.module.css';

export default function AddAddressPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        label: 'Home',
        street: '',
        city: 'Mumbai',
        postalCode: '',
        isDefault: false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            router.push('/profile');
        }, 1000);
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <Button variant="ghost" className={styles.backButton} onClick={() => router.push('/profile')}>
                        ← Back to Profile
                    </Button>

                    <div className={styles.formContainer}>
                        <h1 className={styles.title}>Add New Address</h1>

                        <Card elevation="elevated" className={styles.card}>
                            <form onSubmit={handleSubmit}>
                                <div className={styles.formGroup}>
                                    <label>Label (e.g., Home, Work)</label>
                                    <Input
                                        type="text"
                                        value={formData.label}
                                        onChange={e => setFormData({ ...formData, label: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Street Address</label>
                                    <Input
                                        type="text"
                                        value={formData.street}
                                        onChange={e => setFormData({ ...formData, street: e.target.value })}
                                        placeholder="Flat No, Building, Street"
                                        required
                                    />
                                </div>

                                <div className={styles.row}>
                                    <div className={styles.formGroup}>
                                        <label>City</label>
                                        <Input
                                            type="text"
                                            value={formData.city}
                                            onChange={e => setFormData({ ...formData, city: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Postal Code</label>
                                        <Input
                                            type="text"
                                            value={formData.postalCode}
                                            onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.checkboxGroup}>
                                    <input
                                        type="checkbox"
                                        id="default"
                                        checked={formData.isDefault}
                                        onChange={e => setFormData({ ...formData, isDefault: e.target.checked })}
                                    />
                                    <label htmlFor="default">Set as default address</label>
                                </div>

                                <div className={styles.actions}>
                                    <Button type="button" variant="ghost" onClick={() => router.push('/profile')}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" variant="primary" loading={loading}>
                                        Save Address
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </div>
                </div>
            </main>
        </>
    );
}
