'use client';

import React from 'react';
import Sidebar from '../../components/Sidebar';
import { Card } from '@reality/ui';
import styles from './page.module.css';

export default function AnalyticsPage() {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Analytics & Reports</h1>
                        <p className={styles.subtitle}>Platform performance insights</p>
                    </div>
                </div>

                <div className={styles.metricsGrid}>
                    <Card elevation="elevated" className={styles.metricCard}>
                        <div className={styles.metricHeader}>
                            <span className={styles.metricLabel}>Total Revenue (Month)</span>
                            <span className={styles.metricTrend}>+12.5%</span>
                        </div>
                        <div className={styles.metricValue}>₹125,680</div>
                        <div className={styles.metricCompare}>vs ₹111,760 last month</div>
                    </Card>

                    <Card elevation="elevated" className={styles.metricCard}>
                        <div className={styles.metricHeader}>
                            <span className={styles.metricLabel}>Orders (Month)</span>
                            <span className={styles.metricTrend}>+8.3%</span>
                        </div>
                        <div className={styles.metricValue}>1,247</div>
                        <div className={styles.metricCompare}>vs 1,151 last month</div>
                    </Card>

                    <Card elevation="elevated" className={styles.metricCard}>
                        <div className={styles.metricHeader}>
                            <span className={styles.metricLabel}>Avg Order Value</span>
                            <span className={styles.metricTrend}>+3.2%</span>
                        </div>
                        <div className={styles.metricValue}>₹448</div>
                        <div className={styles.metricCompare}>vs ₹434 last month</div>
                    </Card>

                    <Card elevation="elevated" className={styles.metricCard}>
                        <div className={styles.metricHeader}>
                            <span className={styles.metricLabel}>Active Subscribers</span>
                            <span className={styles.metricTrend}>+15.6%</span>
                        </div>
                        <div className={styles.metricValue}>456</div>
                        <div className={styles.metricCompare}>vs 394 last month</div>
                    </Card>
                </div>

                <div className={styles.chartsGrid}>
                    <Card elevation="elevated" className={styles.chartCard}>
                        <h3 className={styles.chartTitle}>Revenue Trend (Last 7 Days)</h3>
                        <div className={styles.chartPlaceholder}>
                            📊 Chart visualization coming soon (integrate Recharts)
                        </div>
                    </Card>

                    <Card elevation="elevated" className={styles.chartCard}>
                        <h3 className={styles.chartTitle}>Top Products</h3>
                        <div className={styles.topProducts}>
                            <div className={styles.productItem}>
                                <span>1. Fresh Whole Milk</span>
                                <span className={styles.productSales}>342 sales</span>
                            </div>
                            <div className={styles.productItem}>
                                <span>2. Organic Vegetables</span>
                                <span className={styles.productSales}>287 sales</span>
                            </div>
                            <div className={styles.productItem}>
                                <span>3. Premium Yogurt</span>
                                <span className={styles.productSales}>223 sales</span>
                            </div>
                            <div className={styles.productItem}>
                                <span>4. Farm Eggs</span>
                                <span className={styles.productSales}>198 sales</span>
                            </div>
                            <div className={styles.productItem}>
                                <span>5. Paneer</span>
                                <span className={styles.productSales}>176 sales</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
}
