'use client';

import React from 'react';
import { useCartStore } from '../../store/cartStore';
import { Button } from '@reality/ui';
import styles from './page.module.css';
import Header from '../../components/Header';

export default function CartPage() {
    const { items, removeItem, updateQuantity, getSubtotal, getDeliveryFee, getTotal, subscription } =
        useCartStore();

    const handleQuantityChange = (productId: string, newQuantity: number) => {
        if (newQuantity >= 1) {
            updateQuantity(productId, newQuantity);
        }
    };

    const handleRemove = (productId: string) => {
        removeItem(productId);
    };

    if (items.length === 0) {
        return (
            <>
                <Header />
                <main className={styles.emptyCart}>
                    <div className={styles.emptyCartContent}>
                        <div className={styles.emptyCartIcon}>🛒</div>
                        <h1 className={styles.emptyCartTitle}>Your cart is empty</h1>
                        <p className={styles.emptyCartText}>
                            Add products to your cart to get started
                        </p>
                        <Button as="a" href="/" variant="primary" size="large">
                            Start Shopping
                        </Button>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <h1 className={styles.title}>Shopping Cart</h1>

                    <div className={styles.cartLayout}>
                        {/* Cart Items */}
                        <div className={styles.cartItems}>
                            {items.map((item) => (
                                <div key={item.productId} className={styles.cartItem}>
                                    <img
                                        src={item.imageUrl}
                                        alt={item.name}
                                        className={styles.itemImage}
                                    />

                                    <div className={styles.itemDetails}>
                                        <h3 className={styles.itemName}>{item.name}</h3>
                                        <p className={styles.itemCategory}>{item.category}</p>
                                        <p className={styles.itemPrice}>
                                            ₹{item.price} <span className={styles.itemUnit}>per {item.unit}</span>
                                        </p>
                                    </div>

                                    <div className={styles.itemActions}>
                                        <div className={styles.quantityControl}>
                                            <button
                                                className={styles.quantityButton}
                                                onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                                aria-label="Decrease quantity"
                                            >
                                                −
                                            </button>
                                            <span className={styles.quantity}>{item.quantity}</span>
                                            <button
                                                className={styles.quantityButton}
                                                onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            className={styles.removeButton}
                                            onClick={() => handleRemove(item.productId)}
                                            aria-label="Remove item"
                                        >
                                            🗑️ Remove
                                        </button>
                                    </div>

                                    <div className={styles.itemTotal}>
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className={styles.orderSummary}>
                            <h2 className={styles.summaryTitle}>Order Summary</h2>

                            {subscription?.isActive && (
                                <div className={styles.subscriptionBanner}>
                                    <div className={styles.subscriptionIcon}>✨</div>
                                    <div>
                                        <strong>Subscriber Benefit</strong>
                                        <p>Free delivery! ({subscription.freeDeliveriesRemaining} remaining)</p>
                                    </div>
                                </div>
                            )}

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

                            <div className={styles.summaryDivider} />

                            <div className={styles.summaryRow + ' ' + styles.summaryTotal}>
                                <span>Total</span>
                                <span>₹{getTotal().toFixed(2)}</span>
                            </div>

                            <Button
                                variant="primary"
                                size="large"
                                fullWidth
                                as="a"
                                href="/checkout"
                                className={styles.checkoutButton}
                            >
                                Proceed to Checkout
                            </Button>

                            <a href="/" className={styles.continueShopping}>
                                ← Continue Shopping
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
