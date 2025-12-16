// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

// Mock data fallback
const MOCK_PRODUCTS = [
    {
        id: 'prod-1',
        name: 'Fresh Whole Milk',
        description: 'Fresh farm milk delivered daily',
        price: 60,
        currentPrice: 60,
        category: 'Dairy',
        imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
        isAvailable: true,
        stockQuantity: 50,
        badge: 'Bestseller',
    },
    {
        id: 'prod-2',
        name: 'Premium Yogurt',
        description: 'Creamy Greek yogurt',
        price: 80,
        currentPrice: 80,
        category: 'Dairy',
        imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
        isAvailable: true,
        stockQuantity: 30,
    },
    {
        id: 'prod-3',
        name: 'Fresh Vegetables',
        description: 'Farm fresh seasonal vegetables',
        price: 120,
        currentPrice: 120,
        category: 'Vegetables',
        imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400',
        isAvailable: true,
        stockQuantity: 40,
    },
];

// Helper function
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    try {
        const response = await fetch(url, {
            headers: { 'Content-Type': 'application/json', ...options.headers },
            ...options,
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'API request failed');
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Product API
export const productAPI = {
    getAll: async (params?: { category?: string; search?: string; featured?: boolean }) => {
        try {
            const queryParams = new URLSearchParams();
            if (params?.category) queryParams.append('category', params.category);
            if (params?.search) queryParams.append('search', params.search);
            if (params?.featured) queryParams.append('featured', 'true');

            const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
            return await fetchAPI(endpoint);
        } catch (error) {
            // Fallback to mock data
            return { success: true, data: MOCK_PRODUCTS };
        }
    },

    getById: async (id: string) => {
        try {
            return await fetchAPI(`/products/${id}`);
        } catch (error) {
            const product = MOCK_PRODUCTS.find(p => p.id === id);
            return { success: true, data: product };
        }
    },

    getCategories: async () => {
        try {
            return await fetchAPI('/products/meta/categories');
        } catch (error) {
            return {
                success: true,
                data: [
                    { id: 'cat-1', name: 'Dairy', slug: 'dairy' },
                    { id: 'cat-2', name: 'Vegetables', slug: 'vegetables' },
                    { id: 'cat-3', name: 'Fruits', slug: 'fruits' },
                ],
            };
        }
    },
};

// Order API
export const orderAPI = {
    create: async (orderData: any) => {
        try {
            return await fetchAPI('/orders', {
                method: 'POST',
                body: JSON.stringify(orderData),
            });
        } catch (error) {
            // Demo mode fallback
            return {
                success: true,
                data: {
                    id: `order-${Date.now()}`,
                    orderNumber: `ORD-${Date.now()}`,
                    ...orderData,
                    status: 'pending',
                    createdAt: new Date().toISOString(),
                },
            };
        }
    },

    getAll: async (customerId: string) => {
        try {
            return await fetchAPI(`/orders?customerId=${customerId}`);
        } catch (error) {
            return {
                success: true,
                data: [
                    {
                        id: 'order-1',
                        orderNumber: 'ORD-20240001',
                        total: 340,
                        status: 'delivered',
                        createdAt: '2024-12-10T10:30:00Z',
                        scheduledDeliveryTime: '2024-12-10T18:00:00Z',
                        items: [
                            { productName: 'Fresh Whole Milk', quantity: 3, price: 60 },
                            { productName: 'Premium Yogurt', quantity: 2, price: 80 },
                        ],
                        itemCount: 5,
                        address: {
                            street: '123 Main Street',
                            city: 'Mumbai',
                            state: 'MH',
                            postalCode: '400001',
                        },
                    },
                ],
            };
        }
    },

    getById: async (id: string) => {
        try {
            return await fetchAPI(`/orders/${id}`);
        } catch (error) {
            return { success: true, data: null };
        }
    },
};

// User API
export const userAPI = {
    getById: async (id: string) => {
        try {
            return await fetchAPI(`/users/${id}`);
        } catch (error) {
            return {
                success: true,
                data: {
                    id,
                    fullName: 'Demo User',
                    phone: '+919876543210',
                    email: 'demo@example.com',
                },
            };
        }
    },

    getAddresses: async (userId: string) => {
        try {
            return await fetchAPI(`/users/${userId}/addresses`);
        } catch (error) {
            return {
                success: true,
                data: [
                    {
                        id: 'addr-1',
                        label: 'Home',
                        addressLine1: '123 Main Street',
                        city: 'Mumbai',
                        postalCode: '400001',
                        isDefault: true,
                    },
                ],
            };
        }
    },
};

export default {
    products: productAPI,
    orders: orderAPI,
    users: userAPI,
};
