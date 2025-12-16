// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

// Helper function for API calls
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const defaultOptions: RequestInit = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(url, defaultOptions);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || 'API request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Admin API
export const adminAPI = {
    // Dashboard stats
    getStats: async () => {
        return fetchAPI('/admin/stats');
    },

    // Customer management
    getCustomers: async (params?: { page?: number; limit?: number; search?: string }) => {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);

        const endpoint = `/admin/customers${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
        return fetchAPI(endpoint);
    },

    updateCustomerStatus: async (customerId: string, isActive: boolean) => {
        return fetchAPI(`/admin/customers/${customerId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ isActive }),
        });
    },

    // Product management
    createProduct: async (productData: any) => {
        return fetchAPI('/products', {
            method: 'POST',
            body: JSON.stringify(productData),
        });
    },

    updateProduct: async (productId: string, productData: any) => {
        return fetchAPI(`/products/${productId}`, {
            method: 'PUT',
            body: JSON.stringify(productData),
        });
    },

    deleteProduct: async (productId: string) => {
        return fetchAPI(`/products/${productId}`, {
            method: 'DELETE',
        });
    },

    // Order management
    updateOrderStatus: async (orderId: string, status: string) => {
        return fetchAPI(`/orders/${orderId}/status`, {
            method: 'PATCH',
            body: JSON.STRING({ status }),
        });
    },
};

// Product API
export const productAPI = {
    getAll: async (params?: { category?: string; search?: string; featured?: boolean }) => {
        const queryParams = new URLSearchParams();
        if (params?.category) queryParams.append('category', params.category);
        if (params?.search) queryParams.append('search', params.search);
        if (params?.featured) queryParams.append('featured', 'true');

        const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
        return fetchAPI(endpoint);
    },

    getById: async (id: string) => {
        return fetchAPI(`/products/${id}`);
    },

    getCategories: async () => {
        return fetchAPI('/products/meta/categories');
    },
};

export default {
    admin: adminAPI,
    products: productAPI,
};
