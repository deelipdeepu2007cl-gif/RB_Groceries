export const TEST_USER_ID = process.env.NEXT_PUBLIC_TEST_USER_ID || 'user-test-1';

// Mock user data for when API is not available
export const MOCK_USER = {
    id: TEST_USER_ID,
    subscription: {
        isActive: true,
        nextDelivery: 'Tomorrow, 6:00 AM',
        freeDeliveriesRemaining: 25,
        planType: 'Monthly',
    },
    addresses: [
        {
            id: 'addr-home',
            type: 'home' as const,
            street: '123 Main Street',
            apartment: 'Apt 4B',
            city: 'Mumbai',
            state: 'Maharashtra',
            postalCode: '400001',
        },
        {
            id: 'addr-work',
            type: 'work' as const,
            street: '456 Business Park',
            apartment: 'Floor 3',
            city: 'Mumbai',
            state: 'Maharashtra',
            postalCode: '400002',
        },
    ],
};
