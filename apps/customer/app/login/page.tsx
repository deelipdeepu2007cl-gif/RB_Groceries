'use client';

import React, { useState } from 'react';
import { Button, Input, Card } from '@reality/ui';
import styles from './page.module.css';

export default function LoginPage() {
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [loading, setLoading] = useState(false);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phone || phone.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }

        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        alert(`OTP sent to ${phone} (Demo: Use any 6 digit code)`);
        setStep('otp');
        setLoading(false);
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otp || otp.length !== 6) {
            alert('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        alert('Login successful! (Demo Mode)');
        window.location.href = '/';
        setLoading(false);
    };

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <div className={styles.loginCard}>
                    <div className={styles.logo}>
                        <h1 className={styles.logoText}>Reality</h1>
                        <span className={styles.logoSubtext}>Groceries</span>
                    </div>

                    <h2 className={styles.title}>
                        {step === 'phone' ? 'Welcome Back!' : 'Verify OTP'}
                    </h2>
                    <p className={styles.subtitle}>
                        {step === 'phone'
                            ? 'Enter your phone number to get started'
                            : `Enter the OTP sent to ${phone}`}
                    </p>

                    {step === 'phone' ? (
                        <form onSubmit={handleSendOTP} className={styles.form}>
                            <Input
                                type="tel"
                                label="Phone Number"
                                placeholder="+91 98765 43210"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                size="large"
                                required
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="large"
                                fullWidth
                                loading={loading}
                            >
                                {loading ? 'Sending OTP...' : 'Send OTP'}
                            </Button>

                            <p className={styles.termsText}>
                                By continuing, you agree to our{' '}
                                <a href="/terms">Terms of Service</a> and{' '}
                                <a href="/privacy">Privacy Policy</a>
                            </p>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOTP} className={styles.form}>
                            <Input
                                type="text"
                                label="OTP Code"
                                placeholder="Enter 6-digit code"
                                value={otp}
                                onChange={(e) => setOTP(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                size="large"
                                maxLength={6}
                                required
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="large"
                                fullWidth
                                loading={loading}
                            >
                                {loading ? 'Verifying...' : 'Verify & Login'}
                            </Button>

                            <button
                                type="button"
                                onClick={() => setStep('phone')}
                                className={styles.backButton}
                            >
                                ← Change phone number
                            </button>
                        </form>
                    )}

                    <div className={styles.demoNotice}>
                        <strong>Demo Mode:</strong> Use any phone number and any 6-digit OTP
                    </div>
                </div>

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>🚚</div>
                        <h3>Free Daily Delivery</h3>
                        <p>One free delivery per day for subscribers</p>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>📦</div>
                        <h3>Smart Bundling</h3>
                        <p>Orders after 8 PM bundled with morning milk</p>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>💰</div>
                        <h3>Best Prices</h3>
                        <p>Competitive prices with special discounts</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
