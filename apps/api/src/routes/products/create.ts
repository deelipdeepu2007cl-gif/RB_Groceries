import { Router, Request, Response } from 'express';
import { query } from '../../db';

const router = Router();

/**
 * POST /api/v1/products
 * Create a new product (admin only)
 */
router.post('/', async (req: Request, res: Response) => {
    try {
        const {
            name,
            slug,
            description,
            categoryId,
            imageUrl,
            unit,
            basePrice,
            currentPrice,
            stockQuantity,
            isAvailable,
            isFeatured,
        } = req.body;

        // Validation
        if (!name || !categoryId || !basePrice || !currentPrice) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields',
                message: 'name, categoryId, basePrice, and currentPrice are required',
            });
        }

        // Generate slug if not provided
        const productSlug = slug || name.toLowerCase().replace(/\s+/g, '-');

        // Insert product
        const result = await query(
            `INSERT INTO products (
        name, slug, description, category_id, image_url, unit,
        base_price, current_price, stock_quantity, is_available, is_featured
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *`,
            [
                name,
                productSlug,
                description || '',
                categoryId,
                imageUrl || '/images/placeholder-product.jpg',
                unit || 'unit',
                basePrice,
                currentPrice,
                stockQuantity || 0,
                isAvailable !== false,
                isFeatured || false,
            ]
        );

        res.status(201).json({
            success: true,
            data: result.rows[0],
            message: 'Product created successfully',
        });
    } catch (error: any) {
        console.error('Error creating product:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create product',
            message: error.message,
        });
    }
});

export default router;
