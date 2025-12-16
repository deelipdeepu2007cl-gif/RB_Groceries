'use client';

import React, { useState } from 'react';
import Header from '../../components/Header';
import { useCartStore } from '../../store/cartStore';
import { Button, Input, Card } from '@reality/ui';
import { orderAPI } from '../../lib/api';
import { TEST_USER_ID } from '../../lib/constants';
import styles from './page.module.css';

interface Address {
    id: string;
    type: 'home' | 'work' | 'other';
    street: string;
    apartment: string;
    city: string;
    state: string;
    postalCode: string;
}

// Sample saved addresses (will come from API/state later)
const SAMPLE_ADDRESSES: Address[] = [
    {
        id: '1',
        type: 'home',
        street: '123 Main Street',
        apartment: 'Apt 4B',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400001',
    },
    {
        id: '2',
        type: 'work',
        street: '456 Business Park',
        apartment: 'Floor 3',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400002',
    },
];

export default function CheckoutPage() {
    const { items, getSubtotal, getDeliveryFee, getTotal, subscription, clearCart } =
        useCartStore();
    const [selectedAddress, setSelectedAddress] = useState<string>(SAMPLE_ADDRESSES[0].id);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('upi');
    const [isProcessing, setIsProcessing] = useState(false);

    // Calculate delivery time based on current time
    const getDeliveryTime = () => {
        const now = new Date();
        const hour = now.getHours();

        if (hour >= 20) {
            // After 8 PM - deliver tomorrow morning with milk
            return {
                time: 'Tomorrow, 6:00 AM',
                bundled: true,
                message: 'Your order will be bundled with your morning milk delivery',
            };
        } else {
            // Same day delivery
            return {
                time: 'Today, within 2 hours',
                bundled: false,
                message: 'Express delivery to your door',
            };
        }
    };

    const deliveryInfo = getDeliveryTime();

    const handlePlaceOrder = async () => {
        setIsProcessing(true);

        try {
            // Prepare order data
            const orderData = {
                customerId: TEST_USER_ID,
                items: items.map((item) => ({
                    productId: item.productId,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                })),
                deliveryAddressId: selectedAddress,
                subscriptionId: subscription?.isActive ? 'sub-test-1' : undefined,
                deliveryFee: getDeliveryFee(),
                discount: 0,
                notes: `Payment method: ${paymentMethod.toUpperCase()}`,
            };

            // Try to create order via API
            try {
                const response = await orderAPI.create(orderData);

                if (response.success) {
                    alert(
                        `Order placed successfully! 🎉\n\nOrder Number: ${response.data.orderNumber}\nTotal: ₹${response.data.total}\nDelivery: ${deliveryInfo.time}`
                    );
                    clearCart();
                    window.location.href = '/';
                } else {
                    throw new Error('Order creation failed');
                }
            } catch (apiError) {
                // Fallback: Simulate order creation
                console.log('API not available, simulating order creation');
                const mockOrderNumber = 'ORD-' + Date.now().toString().slice(-8);

                alert(
                    `Order placed successfully! 🎉 (Demo Mode)\n\nOrder Number: ${mockOrderNumber}\nTotal: ₹${getTotal()}\nDelivery: ${deliveryInfo.time}`
                );
                clearCart();
                window.location.href = '/';
            }
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (items.length === 0) {
        return (
            <>
                <Header />
                <main className={styles.emptyCheckout}>
                    <div className={styles.emptyContent}>
                        <div className={styles.emptyIcon}>🛒</div>
                        <h1>Your cart is empty</h1>
                        <p>Add items to your cart before checking out</p>
                        <Button as="a" href="/products" variant="primary" size="large">
                            Browse Products
                        </Button>
                    </div>
                </main>
            </>
        );
    }

    const selectedAddr = SAMPLE_ADDRESSES.find((addr) => addr.id === selectedAddress);

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <h1 className={styles.title}>Checkout</h1>

                    <div className={styles.checkoutLayout}>
                        {/* Main Content */}
                        <div className={styles.checkoutContent}>
                            {/* Delivery Address */}
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>
                                    <span className={styles.stepNumber}>1</span>
                                    Delivery Address
                                </h2>

                                <div className={styles.addressList}>
                                    {SAMPLE_ADDRESSES.map((address) => (
                                        <Card
                                            key={address.id}
                                            padding="normal"
                                            elevation={selectedAddress === address.id ? 'elevated' : 'flat'}
                                            interactive
                                            onClick={() => setSelectedAddress(address.id)}
                                            className={`${styles.addressCard} ${selectedAddress === address.id ? styles.addressCardSelected : ''
                                                }`}
                                        >
                                            <div className={styles.addressHeader}>
                                                <input
                                                    type="radio"
                                                    name="address"
                                                    checked={selectedAddress === address.id}
                                                    onChange={() => setSelectedAddress(address.id)}
                                                    className={styles.addressRadio}
                                                />
                                                <span className={styles.addressType}>
                                                    {address.type === 'home' ? '🏠' : address.type === 'work' ? '🏢' : '📍'}{' '}
                                                    {address.type.charAt(0).toUpperCase() + address.type.slice(1)}
                                                </span>
                                            </div>
                                            <div className={styles.addressDetails}>
                                                <p>{address.street}</p>
                                                {address.apartment && <p>{address.apartment}</p>}
                                                <p>
                                                    {address.city}, {address.state} {address.postalCode}
                                                </p>
                                            </div>
                                        </Card>
                                    ))}
                                </div>

                                <Button variant="ghost" size="medium" className={styles.addAddressButton}>
                                    + Add New Address
                                </Button>
                            </section>

                            {/* Delivery Time */}
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>
                                    <span className={styles.stepNumber}>2</span>
                                    Delivery Time
                                </h2>

                                <Card padding="normal" elevation="flat" className={styles.deliveryTimeCard}>
                                    <div className={styles.deliveryTimeIcon}>
                                        {deliveryInfo.bundled ? '📦🥛' : '🚚'}
                                    </div>
                                    <div className={styles.deliveryTimeInfo}>
                                        <strong className={styles.deliveryTime}>{deliveryInfo.time}</strong>
                                        <p className={styles.deliveryMessage}>{deliveryInfo.message}</p>
                                        {deliveryInfo.bundled && subscription?.isActive && (
                                            <div className={styles.bundleNotice}>
                                                💡 Minimal delivery fee due to bundling
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </section>

                            {/* Payment Method */}
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>
                                    <span className={styles.stepNumber}>3</span>
                                    Payment Method
                                </h2>

                                <div className={styles.paymentMethods}>
                                    <Card
                                        padding="normal"
                                        elevation={paymentMethod === 'upi' ? 'elevated' : 'flat'}
                                        interactive
                                        onClick={() => setPaymentMethod('upi')}
                                        className={`${styles.paymentCard} ${paymentMethod === 'upi' ? styles.paymentCardSelected : ''
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={paymentMethod === 'upi'}
                                            onChange={() => setPaymentMethod('upi')}
                                            className={styles.paymentRadio}
                                        />
                                        <div className={styles.paymentInfo}>
                                            <span className={styles.paymentIcon}>📱</span>
                                            <span className={styles.paymentName}>UPI</span>
                                        </div>
                                        <span className={styles.paymentRecommended}>Recommended</span>
                                    </Card>

                                    <Card
                                        padding="normal"
                                        elevation={paymentMethod === 'card' ? 'elevated' : 'flat'}
                                        interactive
                                        onClick={() => setPaymentMethod('card')}
                                        className={`${styles.paymentCard} ${paymentMethod === 'card' ? styles.paymentCardSelected : ''
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={paymentMethod === 'card'}
                                            onChange={() => setPaymentMethod('card')}
                                            className={styles.paymentRadio}
                                        />
                                        <div className={styles.paymentInfo}>
                                            <span className={styles.paymentIcon}>💳</span>
                                            <span className={styles.paymentName}>Card</span>
                                        </div>
                                    </Card>

                                    <Card
                                        padding="normal"
                                        elevation={paymentMethod === 'cod' ? 'elevated' : 'flat'}
                                        interactive
                                        onClick={() => setPaymentMethod('cod')}
                                        className={`${styles.paymentCard} ${paymentMethod === 'cod' ? styles.paymentCardSelected : ''
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={paymentMethod === 'cod'}
                                            onChange={() => setPaymentMethod('cod')}
                                            className={styles.paymentRadio}
                                        />
                                        <div className={styles.paymentInfo}>
                                            <span className={styles.paymentIcon}>💵</span>
                                            <span className={styles.paymentName}>Cash on Delivery</span>
                                        </div>
                                    </Card>
                                </div>
                            </section>
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className={styles.orderSummarySidebar}>
                            <Card padding="spacious" elevation="elevated" className={styles.summaryCard}>
                                <h3 className={styles.summaryTitle}>Order Summary</h3>

                                {/* Items List */}
                                <div className={styles.summaryItems}>
                                    {items.map((item) => (
                                        <div key={item.productId} className={styles.summaryItem}>
                                            <span className={styles.itemName}>
                                                {item.name} x {item.quantity}
                                            </span>
                                            <span className={styles.itemPrice}>
                                                ₹{(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className={styles.summaryDivider} />

                                {/* Pricing */}
                                <div className={styles.summaryRow}>
                                    <span>Subtotal</span>
                                    <span>₹{getSubtotal().toFixed(2)}</span>
                                </div>

                                <div className={styles.summaryRow}>
                                    <span>Delivery Fee</span>
                                    <span className={getDeliveryFee() === 0 ? styles.freeDelivery : ''}>
                                        {getDeliveryFee() === 0 ? 'FREE' : `₹${getDeliveryFee().toFixed(2)}`}
                                    </span>
                                </div>

                                {subscription?.isActive && getDeliveryFee() === 0 && (
                                    <div className={styles.subscriptionSavings}>
                                        ✨ Saved ₹40 with subscription!
                                    </div>
                                )}

                                <div className={styles.summaryDivider} />

                                <div className={styles.summaryTotal}>
                                    <span>Total</span>
                                    <span>₹{getTotal().toFixed(2)}</span>
                                </div>

                                <Button
                                    variant="primary"
                                    size="large"
                                    fullWidth
                                    loading={isProcessing}
                                    onClick={handlePlaceOrder}
                                    className={styles.placeOrderButton}
                                >
                                    {isProcessing ? 'Processing...' : 'Place Order'}
                                </Button>

                                {/* Delivery Address Preview */}
                                {selectedAddr && (
                                    <div className={styles.deliveryPreview}>
                                        <strong>Delivering to:</strong>
                                        <p>
                                            {selectedAddr.street}, {selectedAddr.apartment}
                                            <br />
                                            {selectedAddr.city}, {selectedAddr.state}
                                        </p>
                                    </div>
                                )}
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
