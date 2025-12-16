import { Router, Request, Response } from 'express';
import { query } from '../db';

const router = Router();

/**
 * GET /api/v1/users/:id
 * Get user by ID with profile and subscription
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Get user with profile
        const userSql = `
      SELECT 
        u.id, u.phone, u.email, u.full_name, u.role, u.is_active, u.is_verified,
        u.created_at,
        cp.preferred_delivery_time, cp.referral_code, cp.wallet_balance, cp.total_orders
      FROM users u
      LEFT JOIN customer_profiles cp ON u.id = cp.user_id
      WHERE u.id = $1
    `;

        const userResult = await query(userSql, [id]);

        if (userResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'User not found',
            });
        }

        const userRow = userResult.rows[0];

        // Get active subscription
        const subSql = `
      SELECT 
        s.id, s.start_date, s.end_date, s.status,
        s.deliveries_used_today, s.free_deliveries_remaining, s.auto_renew,
        sp.name as plan_name, sp.duration_days, sp.price, sp.discount_percent
      FROM subscriptions s
      LEFT JOIN subscription_plans sp ON s.plan_id = sp.id
      WHERE s.customer_id = $1 AND s.status = 'active'
      ORDER BY s.created_at DESC
      LIMIT 1
    `;

        const subResult = await query(subSql, [id]);

        let subscription = null;
        if (subResult.rows.length > 0) {
            const subRow = subResult.rows[0];
            subscription = {
                id: subRow.id,
                planName: subRow.plan_name,
                startDate: subRow.start_date,
                endDate: subRow.end_date,
                status: subRow.status,
                deliveriesUsedToday: subRow.deliveries_used_today,
                freeDeliveriesRemaining: subRow.free_deliveries_remaining,
                autoRenew: subRow.auto_renew,
                planDetails: {
                    durationDays: subRow.duration_days,
                    price: parseFloat(subRow.price),
                    discountPercent: parseFloat(subRow.discount_percent),
                },
            };
        }

        // Get addresses
        const addressSql = `
      SELECT 
        id, address_type, street_address, apartment, city, state, postal_code,
        latitude, longitude, is_default
      FROM addresses
      WHERE user_id = $1
      ORDER BY is_default DESC, created_at DESC
    `;

        const addressResult = await query(addressSql, [id]);

        const addresses = addressResult.rows.map((row) => ({
            id: row.id,
            type: row.address_type,
            street: row.street_address,
            apartment: row.apartment,
            city: row.city,
            state: row.state,
            postalCode: row.postal_code,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            isDefault: row.is_default,
        }));

        const user = {
            id: userRow.id,
            phone: userRow.phone,
            email: userRow.email,
            fullName: userRow.full_name,
            role: userRow.role,
            isActive: userRow.is_active,
            isVerified: userRow.is_verified,
            profile: {
                preferredDeliveryTime: userRow.preferred_delivery_time,
                referralCode: userRow.referral_code,
                walletBalance: parseFloat(userRow.wallet_balance || 0),
                totalOrders: userRow.total_orders || 0,
            },
            subscription,
            addresses,
            createdAt: userRow.created_at,
        };

        res.json({
            success: true,
            data: user,
        });
    } catch (error: any) {
        console.error('Error fetching user:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch user',
            message: error.message,
        });
    }
});

/**
 * GET /api/v1/users/:id/addresses
 * Get user addresses
 */
router.get('/:id/addresses', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const sql = `
      SELECT 
        id, address_type, street_address, apartment, city, state, postal_code,
        latitude, longitude, is_default, created_at
      FROM addresses
      WHERE user_id = $1
      ORDER BY is_default DESC, created_at DESC
    `;

        const result = await query(sql, [id]);

        const addresses = result.rows.map((row) => ({
            id: row.id,
            type: row.address_type,
            street: row.street_address,
            apartment: row.apartment,
            city: row.city,
            state: row.state,
            postalCode: row.postal_code,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            isDefault: row.is_default,
            createdAt: row.created_at,
        }));

        res.json({
            success: true,
            data: addresses,
            count: addresses.length,
        });
    } catch (error: any) {
        console.error('Error fetching addresses:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch addresses',
            message: error.message,
        });
    }
});

export default router;
