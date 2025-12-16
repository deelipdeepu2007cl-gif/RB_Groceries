import { Router, Request, Response } from 'express';
import { query, getClient } from '../db';

const router = Router();

/**
 * POST /api/v1/orders
 * Create a new order
 */
router.post('/', async (req: Request, res: Response) => {
    const client = await getClient();

    try {
        const {
            customerId,
            items,
            deliveryAddressId,
            subscriptionId,
            deliveryFee,
            discount,
            notes,
        } = req.body;

        // Validation
        if (!customerId || !items || items.length === 0 || !deliveryAddressId) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: customerId, items, deliveryAddressId',
            });
        }

        await client.query('BEGIN');

        // Calculate subtotal
        let subtotal = 0;
        for (const item of items) {
            subtotal += item.price * item.quantity;
        }

        const total = subtotal + (deliveryFee || 0) - (discount || 0);

        // Generate order number
        const orderNumber = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();

        // Determine delivery time based on current hour
        const currentHour = new Date().getHours();
        let scheduledDeliveryTime;
        let isBundled = false;

        if (currentHour >= 20) {
            // After 8 PM - deliver tomorrow morning
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(6, 0, 0, 0);
            scheduledDeliveryTime = tomorrow;
            isBundled = true;
        } else {
            // Same day delivery - 2 hours from now
            scheduledDeliveryTime = new Date(Date.now() + 2 * 60 * 60 * 1000);
        }

        // Insert order
        const orderSql = `
      INSERT INTO orders (
        order_number, customer_id, subscription_id, delivery_address_id,
        subtotal, delivery_fee, discount, total,
        status, is_bundled, scheduled_delivery_time, notes
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING id, order_number, created_at
    `;

        const orderResult = await client.query(orderSql, [
            orderNumber,
            customerId,
            subscriptionId || null,
            deliveryAddressId,
            subtotal,
            deliveryFee || 0,
            discount || 0,
            total,
            'pending',
            isBundled,
            scheduledDeliveryTime,
            notes || null,
        ]);

        const order = orderResult.rows[0];

        // Insert order items
        for (const item of items) {
            const itemSql = `
        INSERT INTO order_items (
          order_id, product_id, product_name, quantity, unit_price, total_price
        ) VALUES ($1, $2, $3, $4, $5, $6)
      `;

            await client.query(itemSql, [
                order.id,
                item.productId,
                item.name,
                item.quantity,
                item.price,
                item.price * item.quantity,
            ]);
        }

        // Update subscription deliveries if applicable
        if (subscriptionId) {
            await client.query(
                `UPDATE subscriptions 
         SET deliveries_used_today = deliveries_used_today + 1,
             free_deliveries_remaining = free_deliveries_remaining - 1
         WHERE id = $1`,
                [subscriptionId]
            );
        }

        await client.query('COMMIT');

        res.status(201).json({
            success: true,
            data: {
                id: order.id,
                orderNumber: order.order_number,
                total,
                scheduledDeliveryTime,
                isBundled,
                createdAt: order.created_at,
            },
            message: 'Order created successfully',
        });
    } catch (error: any) {
        await client.query('ROLLBACK');
        console.error('Error creating order:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create order',
            message: error.message,
        });
    } finally {
        client.release();
    }
});

/**
 * GET /api/v1/orders
 * Get orders for a customer
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const { customerId } = req.query;

        if (!customerId) {
            return res.status(400).json({
                success: false,
                error: 'customerId is required',
            });
        }

        const sql = `
      SELECT 
        o.id, o.order_number, o.subtotal, o.delivery_fee, o.discount, o.total,
        o.status, o.is_bundled, o.scheduled_delivery_time, o.delivered_at,
        o.created_at, o.updated_at,
        a.street_address, a.apartment, a.city, a.state, a.postal_code,
        (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
      FROM orders o
      LEFT JOIN addresses a ON o.delivery_address_id = a.id
      WHERE o.customer_id = $1
      ORDER BY o.created_at DESC
      LIMIT 50
    `;

        const result = await query(sql, [customerId]);

        const orders = result.rows.map((row) => ({
            id: row.id,
            orderNumber: row.order_number,
            subtotal: parseFloat(row.subtotal),
            deliveryFee: parseFloat(row.delivery_fee),
            discount: parseFloat(row.discount),
            total: parseFloat(row.total),
            status: row.status,
            isBundled: row.is_bundled,
            scheduledDeliveryTime: row.scheduled_delivery_time,
            deliveredAt: row.delivered_at,
            itemCount: parseInt(row.item_count),
            address: {
                street: row.street_address,
                apartment: row.apartment,
                city: row.city,
                state: row.state,
                postalCode: row.postal_code,
            },
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        }));

        res.json({
            success: true,
            data: orders,
            count: orders.length,
        });
    } catch (error: any) {
        console.error('Error fetching orders:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch orders',
            message: error.message,
        });
    }
});

/**
 * GET /api/v1/orders/:id
 * Get order details
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Get order
        const orderSql = `
      SELECT 
        o.id, o.order_number, o.customer_id, o.subtotal, o.delivery_fee, o.discount, o.total,
        o.status, o.is_bundled, o.scheduled_delivery_time, o.delivered_at, o.notes,
        o.created_at, o.updated_at,
        a.street_address, a.apartment, a.city, a.state, a.postal_code,
        u.full_name as customer_name, u.phone as customer_phone
      FROM orders o
      LEFT JOIN addresses a ON o.delivery_address_id = a.id
      LEFT JOIN users u ON o.customer_id = u.id
      WHERE o.id = $1
    `;

        const orderResult = await query(orderSql, [id]);

        if (orderResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Order not found',
            });
        }

        const orderRow = orderResult.rows[0];

        // Get order items
        const itemsSql = `
      SELECT 
        id, product_id, product_name, quantity, unit_price, total_price
      FROM order_items
      WHERE order_id = $1
    `;

        const itemsResult = await query(itemsSql, [id]);

        const order = {
            id: orderRow.id,
            orderNumber: orderRow.order_number,
            customerId: orderRow.customer_id,
            customerName: orderRow.customer_name,
            customerPhone: orderRow.customer_phone,
            subtotal: parseFloat(orderRow.subtotal),
            deliveryFee: parseFloat(orderRow.delivery_fee),
            discount: parseFloat(orderRow.discount),
            total: parseFloat(orderRow.total),
            status: orderRow.status,
            isBundled: orderRow.is_bundled,
            scheduledDeliveryTime: orderRow.scheduled_delivery_time,
            deliveredAt: orderRow.delivered_at,
            notes: orderRow.notes,
            items: itemsResult.rows.map((item) => ({
                id: item.id,
                productId: item.product_id,
                name: item.product_name,
                quantity: item.quantity,
                unitPrice: parseFloat(item.unit_price),
                totalPrice: parseFloat(item.total_price),
            })),
            address: {
                street: orderRow.street_address,
                apartment: orderRow.apartment,
                city: orderRow.city,
                state: orderRow.state,
                postalCode: orderRow.postal_code,
            },
            createdAt: orderRow.created_at,
            updatedAt: orderRow.updated_at,
        };

        res.json({
            success: true,
            data: order,
        });
    } catch (error: any) {
        console.error('Error fetching order:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch order',
            message: error.message,
        });
    }
});

export default router;
