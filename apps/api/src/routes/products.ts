import { Router, Request, Response } from 'express';
import { query } from '../db';
import createRouter from './products/create';

const router = Router();

// Mount create route
router.use('/', createRouter);

/**
 * GET /api/v1/products
 * Get all products with optional filters
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const { category, search, featured } = req.query;

        let sql = `
      SELECT 
        p.id, p.name, p.slug, p.description, p.image_url, p.unit,
        p.base_price, p.current_price, p.stock_quantity, p.is_available, p.is_featured,
        c.id as category_id, c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_available = true
    `;

        const params: any[] = [];
        let paramIndex = 1;

        if (category) {
            sql += ` AND c.slug = $${paramIndex}`;
            params.push(category);
            paramIndex++;
        }

        if (featured === 'true') {
            sql += ` AND p.is_featured = true`;
        }

        if (search) {
            sql += ` AND (p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`;
            params.push(`%${search}%`);
            paramIndex++;
        }

        sql += ' ORDER BY p.is_featured DESC, p.name ASC';

        const result = await query(sql, params);

        const products = result.rows.map((row) => ({
            id: row.id,
            name: row.name,
            slug: row.slug,
            description: row.description,
            imageUrl: row.image_url,
            unit: row.unit,
            basePrice: parseFloat(row.base_price),
            currentPrice: parseFloat(row.current_price),
            price: parseFloat(row.current_price), // Alias for frontend
            stockQuantity: row.stock_quantity,
            isAvailable: row.is_available,
            isFeatured: row.is_featured,
            category: row.category_name,
            categoryId: row.category_id,
            categorySlug: row.category_slug,
            badge: row.is_featured ? 'Bestseller' : null,
        }));

        res.json({
            success: true,
            data: products,
            count: products.length,
        });
    } catch (error: any) {
        console.error('Error fetching products:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch products',
            message: error.message,
        });
    }
});

/**
 * GET /api/v1/products/:id
 * Get single product by ID
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const sql = `
      SELECT 
        p.id, p.name, p.slug, p.description, p.image_url, p.unit,
        p.base_price, p.current_price, p.stock_quantity, p.is_available, p.is_featured,
        c.id as category_id, c.name as category_name, c.slug as category_slug,
        p.created_at, p.updated_at
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = $1
    `;

        const result = await query(sql, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Product not found',
            });
        }

        const row = result.rows[0];
        const product = {
            id: row.id,
            name: row.name,
            slug: row.slug,
            description: row.description,
            imageUrl: row.image_url,
            unit: row.unit,
            basePrice: parseFloat(row.base_price),
            currentPrice: parseFloat(row.current_price),
            price: parseFloat(row.current_price),
            stockQuantity: row.stock_quantity,
            isAvailable: row.is_available,
            isFeatured: row.is_featured,
            category: row.category_name,
            categoryId: row.category_id,
            categorySlug: row.category_slug,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        };

        res.json({
            success: true,
            data: product,
        });
    } catch (error: any) {
        console.error('Error fetching product:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch product',
            message: error.message,
        });
    }
});

/**
 * GET /api/v1/products/categories
 * Get all categories
 */
router.get('/meta/categories', async (req: Request, res: Response) => {
    try {
        const sql = `
      SELECT id, name, slug, description, icon_url, display_order
      FROM categories
      WHERE is_active = true
      ORDER BY display_order ASC
    `;

        const result = await query(sql);

        const categories = result.rows.map((row) => ({
            id: row.id,
            name: row.name,
            slug: row.slug,
            description: row.description,
            iconUrl: row.icon_url,
            displayOrder: row.display_order,
        }));

        res.json({
            success: true,
            data: categories,
            count: categories.length,
        });
    } catch (error: any) {
        console.error('Error fetching categories:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch categories',
            message: error.message,
        });
    }
});

/**
 * PUT /api/v1/products/:id
 * Update a product (admin only)
 */
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, description, price, stockQuantity, isAvailable } = req.body;

        // Update product
        const result = await query(
            `UPDATE products 
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           current_price = COALESCE($3, current_price),
           stock_quantity = COALESCE($4, stock_quantity),
           is_available = COALESCE($5, is_available),
           updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
            [name, description, price, stockQuantity, isAvailable, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Product not found',
            });
        }

        res.json({
            success: true,
            data: result.rows[0],
            message: 'Product updated successfully',
        });
    } catch (error: any) {
        console.error('Error updating product:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update product',
            message: error.message,
        });
    }
});

/**
 * DELETE /api/v1/products/:id
 * Delete a product (admin only)
 */
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Soft delete by marking as unavailable
        const result = await query(
            'UPDATE products SET is_available = false, updated_at = NOW() WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Product not found',
            });
        }

        res.json({
            success: true,
            message: 'Product deleted successfully',
        });
    } catch (error: any) {
        console.error('Error deleting product:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete product',
            message: error.message,
        });
    }
});

export default router;
