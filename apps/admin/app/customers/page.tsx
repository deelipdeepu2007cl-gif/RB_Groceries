'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Card, Button } from '@reality/ui';
import { adminAPI } from '../../lib/api';
import styles from './page.module.css';

interface Customer {
    id: string;
    fullName: string;
    phone: string;
    email: string;
    totalOrders: number;
    walletBalance: number;
    hasSubscription: boolean;
    isActive: boolean;
    createdAt: string;
}

const MOCK_CUSTOMERS: Customer[] = [
    {
        id: 'user-test-1',
        fullName: 'Rajesh Kumar',
        phone: '+919876543210',
        email: 'rajesh@example.com',
        totalOrders: 45,
        walletBalance: 150,
        hasSubscription: true,
        isActive: true,
        createdAt: '2024-01-15T10:30:00Z',
    },
    {
        id: 'user-2',
        fullName: 'Priya Sharma',
        phone: '+919876543211',
        email: 'priya@example.com',
        totalOrders: 23,
        walletBalance: 0,
        hasSubscription: false,
        isActive: true,
        createdAt: '2024-03-20T15:45:00Z',
    },
];

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const loadCustomers = async () => {
        setLoading(true);
        try {
            const response = await adminAPI.getCustomers({ search: searchQuery });
            if (response.success) {
                setCustomers(response.data);
            }
        } catch (error) {
            console.log('Using mock data');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (customerId: string, currentStatus: boolean) => {
        try {
            await adminAPI.updateCustomerStatus(customerId, !currentStatus);
            loadCustomers();
        } catch (error) {
            alert('Failed to update customer status');
        }
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Customer Management</h1>
                        <p className={styles.subtitle}>View and manage customer accounts</p>
                    </div>
                </div>

                {/* Search */}
                <div className={styles.searchSection}>
                    <input
                        type="text"
                        placeholder="Search customers by name, phone, or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                    <Button variant="primary" onClick={loadCustomers}>Search</Button>
                </div>

                {/* Stats Cards */}
                <div className={styles.statsGrid}>
                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>👥</div>
                        <div>
                            <div className={styles.statValue}>{customers.length}</div>
                            <div className={styles.statLabel}>Total Customers</div>
                        </div>
                    </Card>

                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>⭐</div>
                        <div>
                            <div className={styles.statValue}>
                                {customers.filter((c) => c.hasSubscription).length}
                            </div>
                            <div className={styles.statLabel}>Active Subscribers</div>
                        </div>
                    </Card>

                    <Card elevation="elevated" className={styles.statCard}>
                        <div className={styles.statIcon}>🎯</div>
                        <div>
                            <div className={styles.statValue}>
                                {customers.filter((c) => c.isActive).length}
                            </div>
                            <div className={styles.statLabel}>Active Customers</div>
                        </div>
                    </Card>
                </div>

                {/* Customers Table */}
                <Card elevation="elevated" className={styles.tableCard}>
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Customer Name</th>
                                    <th>Contact</th>
                                    <th>Total Orders</th>
                                    <th>Wallet Balance</th>
                                    <th>Subscription</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map((customer) => (
                                    <tr key={customer.id}>
                                        <td className={styles.customerName}>{customer.fullName}</td>
                                        <td>
                                            <div className={styles.contact}>
                                                <div>{customer.phone}</div>
                                                <div className={styles.email}>{customer.email}</div>
                                            </div>
                                        </td>
                                        <td className={styles.orders}>{customer.totalOrders}</td>
                                        <td className={styles.wallet}>₹{customer.walletBalance}</td>
                                        <td>
                                            {customer.hasSubscription ? (
                                                <span className={styles.subscriberBadge}>Subscriber</span>
                                            ) : (
                                                <span className={styles.nonSubscriberBadge}>No Plan</span>
                                            )}
                                        </td>
                                        <td>
                                            <span
                                                className={customer.isActive ? styles.statusActive : styles.statusInactive}
                                            >
                                                {customer.isActive ? 'Active' : 'Blocked'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button className={styles.actionButtonView}>View</button>
                                                <button
                                                    className={
                                                        customer.isActive ? styles.actionButtonBlock : styles.actionButtonUnblock
                                                    }
                                                    onClick={() => handleToggleStatus(customer.id, customer.isActive)}
                                                >
                                                    {customer.isActive ? 'Block' : 'Unblock'}
                                                </button>
                                            </div>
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
