import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    quantity: number;
    unit: string;
    imageUrl: string;
    category: string;
}

export interface Subscription {
    isActive: boolean;
    nextDelivery: string;
    freeDeliveriesRemaining: number;
    planType: string;
}

interface CartStore {
    // Cart state
    items: CartItem[];
    subscription: Subscription | null;

    // Cart actions
    addItem: (product: Omit<CartItem, 'quantity'>) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;

    // Computed values
    getTotalItems: () => number;
    getSubtotal: () => number;
    getDeliveryFee: () => number;
    getTotal: () => number;

    // Subscription
    setSubscription: (subscription: Subscription) => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            subscription: {
                isActive: true,
                nextDelivery: 'Tomorrow, 6:00 AM',
                freeDeliveriesRemaining: 25,
                planType: 'Monthly',
            },

            addItem: (product) => {
                const items = get().items;
                const existingItem = items.find((item) => item.productId === product.productId);

                if (existingItem) {
                    // Increment quantity if item already exists
                    set({
                        items: items.map((item) =>
                            item.productId === product.productId
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        ),
                    });
                } else {
                    // Add new item with quantity 1
                    set({
                        items: [...items, { ...product, quantity: 1 }],
                    });
                }
            },

            removeItem: (productId) => {
                set({
                    items: get().items.filter((item) => item.productId !== productId),
                });
            },

            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(productId);
                    return;
                }

                set({
                    items: get().items.map((item) =>
                        item.productId === productId ? { ...item, quantity } : item
                    ),
                });
            },

            clearCart: () => {
                set({ items: [] });
            },

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            getDeliveryFee: () => {
                const subscription = get().subscription;
                const subtotal = get().getSubtotal();

                // Free delivery for subscribers with remaining free deliveries
                if (subscription?.isActive && subscription.freeDeliveriesRemaining > 0) {
                    return 0;
                }

                // Delivery fee calculation
                if (subtotal >= 500) {
                    return 0; // Free delivery for orders above ₹500
                } else if (subtotal >= 300) {
                    return 20; // Reduced delivery fee
                } else {
                    return 40; // Standard delivery fee
                }
            },

            getTotal: () => {
                return get().getSubtotal() + get().getDeliveryFee();
            },

            setSubscription: (subscription) => {
                set({ subscription });
            },
        }),
        {
            name: 'reality-cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
