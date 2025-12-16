'use client';

import React from 'react';
import Sidebar from '../../components/Sidebar';
import { Card } from '@reality/ui';
import styles from './page.module.css';

const MOCK_COUPONS = [
    { id: '1', code: 'WELCOME50', type: 'fixed', value: 50, minOrder: 200, used: 23, limit: 1000, active: true, validUntil: '2025-03-15' },
    { id: '2', code: 'SAVE100', type: 'fixed', value: 100, minOrder: 500, used: 45, limit: 500, active: true, validUntil: '2025-01-31' },
    { id: '3', code: 'GET10', type: 'percentage', value: 10, minOrder: 0, used: 156, limit: 1000, active: true, validUntil: '2025-02-28' },
];

export default function CouponsPage() {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Coupon Management</h1>
                        <p className={styles.subtitle}>Manage promotional codes and offers</p>
                    </div>
                </div>

                <Card elevation="elevated" className={styles.tableCard}>
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Type</th>
                                    <th>Discount</th>
                                    <th>Min Order</th>
                                    <th>Usage</th>
                                    <th>Valid Until</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_COUPONS.map((coupon) => (
                                    <tr key={coupon.id}>
                                        <td className={styles.code}>{coupon.code}</td>
                                        <td className={styles.type}>{coupon.type}</td>
                                        <td className={styles.value}>
                                            {coupon.type === 'percentage' ? `${coupon.value}%` : `₹${coupon.value}`}
                                        </td>
                                        <td>₹{coupon.minOrder}</td>
                                        <td>
                                            <span className={styles.usage}>
                                                {coupon.used}/{coupon.limit}
                                            </span>
                                        </td>
                                        <td className={styles.date}>{coupon.validUntil}</td>
                                        <td>
                                            <span className={coupon.active ? styles.statusActive : styles.statusInactive}>
                                                {coupon.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </main>
        </div>
    );
}
