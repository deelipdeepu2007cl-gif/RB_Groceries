'use client';

import React from 'react';
import Sidebar from '../../components/Sidebar';
import styles from './page.module.css';

export default function DashboardPage() {
    const stats = [
        { label: 'Total Orders', value: '1,247', icon: '📦', change: '+12.5%' },
        { label: 'Revenue', value: '₹1.2L', icon: '💰', change: '+8.3%' },
        { label: 'Customers', value: '856', icon: '👥', change: '+15.2%' },
        { label: 'Pending', value: '23', icon: '⏳', change: '-5.1%' },
    ];

    const recentOrders = [
        { id: 'ORD-001', customer: 'Rajesh Kumar', amount: 340, status: 'pending' },
        { id: 'ORD-002', customer: 'Priya Sharma', amount: 560, status: 'confirmed' },
        { id: 'ORD-003', customer: 'Amit Patel', amount: 220, status: 'delivered' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Dashboard</h1>
                        <p className={styles.subtitle}>Welcome back, Admin</p>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={styles.statIcon}>{stat.icon}</div>
                            <div className={styles.statContent}>
                                <div className={styles.statLabel}>{stat.label}</div>
                                <div className={styles.statValue}>{stat.value}</div>
                                <div className={styles.statChange}>{stat.change}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Orders */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Recent Orders</h2>
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id}>
                                        <td className={styles.orderId}>{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td className={styles.amount}>₹{order.amount}</td>
                                        <td>
                                            <span className={styles[`status-${order.status}`]}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
