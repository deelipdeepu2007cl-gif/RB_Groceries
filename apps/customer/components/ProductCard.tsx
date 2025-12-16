'use client';

import React, { useState } from 'react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: string;
    name: string;
    description: string;
    price: number;
    unit: string;
    category: string;
    imageUrl: string;
    badge?: string;
    onAddToCart?: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    id,
    name,
    description,
    price,
    unit,
    category,
    imageUrl,
    badge,
    onAddToCart,
}) => {
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsAdding(true);
        onAddToCart?.(id);

        setTimeout(() => {
            setIsAdding(false);
        }, 300);
    };

    return (
        <div className={styles.productCard}>
            <div className={styles.imageContainer}>
                <img src={imageUrl} alt={name} className={styles.image} />
                {badge && <span className={styles.badge}>{badge}</span>}
            </div>

            <div className={styles.content}>
                <div className={styles.category}>{category}</div>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.description}>{description}</p>

                <div className={styles.footer}>
                    <div className={styles.priceContainer}>
                        <span className={styles.price}>₹{price}</span>
                        <span className={styles.unit}>per {unit}</span>
                    </div>
                    <button
                        className={`${styles.addButton} ${isAdding ? styles.adding : ''}`}
                        onClick={handleAddToCart}
                        aria-label="Add to cart"
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
