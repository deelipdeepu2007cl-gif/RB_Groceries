'use client';

import React from 'react';
import Sidebar from '../../components/Sidebar';
import { Card } from '@reality/ui';
import styles from './page.module.css';

const MOCK_PARTNERS = [
    { id: '1', name: 'Rahul Verma', phone: '+919876543201', vehicle: 'Bike - MH12AB1234', deliveries: 145, rating: 4.8, status: 'active' },
    { id: '2', name: 'Amit Singh', phone: '+919876543202', vehicle: 'Bike - MH12CD5678', deliveries: 98, rating: 4.6, status: 'active' },
    { id: '3', name: 'Vijay Kumar', phone: '+919876543203', vehicle: 'Bike - MH12EF9012', deliveries: 203, rating: 4.9, status: 'inactive' },
];

export default function DeliveryPartnersPage() {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Delivery Partners</h1>
                        <p className={styles.subtitle}>Manage delivery partner network</p>
                    </div>
                </div>

                <div className={styles.statsGrid}>
                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>🚚</div>
                        <div>
                            <div className={styles.statValue}>{MOCK_PARTNERS.length}</div>
                            <div className={styles.statLabel}>Total Partners</div>
                        </div>
                    </Card>

                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>✅</div>
                        <div>
                            <div className={styles.statValue}>{MOCK_PARTNERS.filter(p => p.status === 'active').length}</div>
                            <div className={styles.statLabel}>Active Today</div>
                        </div>
                    </Card>

                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>⭐</div>
                        <div>
                            <div className={styles.statValue}>4.8</div>
                            <div className={styles.statLabel}>Average Rating</div>
                        </div>
                    </Card>
                </div>

                <Card elevation="elevated" className={styles.tableCard}>
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Contact</th>
                                    <th>Vehicle</th>
                                    <th>Deliveries</th>
                                    <th>Rating</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_PARTNERS.map((partner) => (
                                    <tr key={partner.id}>
                                        <td className={styles.name}>{partner.name}</td>
                                        <td>{partner.phone}</td>
                                        <td className={styles.vehicle}>{partner.vehicle}</td>
                                        <td>{partner.deliveries}</td>
                                        <td>
                                            <span className={styles.rating}>⭐ {partner.rating}</span>
                                        </td>
                                        <td>
                                            <span className={partner.status === 'active' ? styles.statusActive : styles.statusInactive}>
                                                {partner.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className={styles.actionButton}>View Details</button>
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
