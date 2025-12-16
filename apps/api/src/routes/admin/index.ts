import { Router, Request, Response } from 'express';
import { query } from '../../db';

const router = Router();

/**
 * GET /api/v1/admin/stats
 * Get dashboard statistics
 */
router.get('/stats', async (req: Request, res: Response) => {
    try {
        // Total orders
        const totalOrders = await query('SELECT COUNT(*) as count FROM orders');

        // Total revenue
        const totalRevenue = await query('SELECT SUM(total) as sum FROM orders WHERE status != $1', ['cancelled']);

        // Active customers (users who placed at least one order)
        const activeCustomers = await query(`
      SELECT COUNT(DISTINCT customer_id) as count 
      FROM orders 
      WHERE created_at >= NOW() - INTERVAL '30 days'
    `);

        // Pending orders
        const pendingOrders = await query('SELECT COUNT(*) as count FROM orders WHERE status = $1', ['pending']);

        // Orders today
        const ordersToday = await query('SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURRENT_DATE');

        // Revenue today
        const revenueToday = await query('SELECT SUM(total) as sum FROM orders WHERE DATE(created_at) = CURRENT_DATE');

        res.json({
            success: true,
            data: {
                totalOrders: parseInt(totalOrders.rows[0].count),
                totalRevenue: parseFloat(totalRevenue.rows[0].sum || 0),
                activeCustomers: parseInt(activeCustomers.rows[0].count),
                pendingOrders: parseInt(pendingOrders.rows[0].count),
                ordersToday: parseInt(ordersToday.rows[0].count),
                revenueToday: parseFloat(revenueToday.rows[0].sum || 0),
            },
        });
    } catch (error: any) {
        console.error('Error fetching admin stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch statistics',
            message: error.message,
        });
    }
});

/**
 * GET /api/v1/admin/customers
 * List all customers with pagination
 */
router.get('/customers', async (req: Request, res: Response) => {
    try {
        const { page = 1, limit = 20, search } = req.query;
        const offset = (Number(page) - 1) * Number(limit);

        let sql = `
      SELECT 
        u.id, u.phone, u.email, u.full_name, u.is_active, u.created_at,
        cp.wallet_balance, cp.total_orders,
        (SELECT COUNT(*) FROM subscriptions WHERE customer_id = u.id AND status = 'active') as has_subscription
      FROM users u
      LEFT JOIN customer_profiles cp ON u.id = cp.user_id
      WHERE u.role = 'customer'
    `;

        const params: any[] = [];
        let paramIndex = 1;

        if (search) {
            sql += ` AND (u.full_name ILIKE $${paramIndex} OR u.phone ILIKE $${paramIndex} OR u.email ILIKE $${paramIndex})`;
            params.push(`%${search}%`);
            paramIndex++;
        }

        sql += ` ORDER BY u.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
        params.push(Number(limit), offset);

        const result = await query(sql, params);

        // Get total count
        const countResult = await query('SELECT COUNT(*) as count FROM users WHERE role = $1', ['customer']);

        const customers = result.rows.map((row) => ({
            id: row.id,
            phone: row.phone,
            email: row.email,
            fullName: row.full_name,
            isActive: row.is_active,
            walletBalance: parseFloat(row.wallet_balance || 0),
            totalOrders: row.total_orders || 0,
            hasSubscription: parseInt(row.has_subscription) > 0,
            createdAt: row.created_at,
        }));

        res.json({
            success: true,
            data: customers,
            pagination: {
                page: Number(page),
                limit: Number(limit),
                total: parseInt(countResult.rows[0].count),
            },
        });
    } catch (error: any) {
        console.error('Error fetching customers:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch customers',
            message: error.message,
        });
    }
});

/**
 * PATCH /api/v1/admin/customers/:id/status
 * Update customer active status (block/unblock)
 */
router.patch('/customers/:id/status', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;

        await query('UPDATE users SET is_active = $1, updated_at = NOW() WHERE id = $2', [isActive, id]);

        res.json({
            success: true,
            message: `Customer ${isActive ? 'activated' : 'deactivated'} successfully`,
        });
    } catch (error: any) {
        console.error('Error updating customer status:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update customer status',
            message: error.message,
        });
    }
});

export default router;
