'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';
import { useCartStore } from '../../store/cartStore';
import { Button } from '@reality/ui';
import { productAPI } from '../../lib/api';
import styles from './page.module.css';

// Fallback products if API is unavailable
const FALLBACK_PRODUCTS = [
    {
        id: '1',
        name: 'Fresh Whole Milk',
        description: 'Premium full-fat milk delivered fresh every morning',
        price: 60,
        unit: 'liter',
        category: 'Milk & Dairy',
        imageUrl: '/images/milk-bottle.jpg',
        badge: 'Bestseller',
    },
    {
        id: '2',
        name: 'Organic Vegetables',
        description: 'Farm-fresh organic vegetables, handpicked daily',
        price: 120,
        unit: 'kg',
        category: 'Vegetables',
        imageUrl: '/images/vegetables.jpg',
        badge: 'Fresh',
    },
    {
        id: '3',
        name: 'Premium Yogurt',
        description: 'Creamy Greek yogurt made from fresh milk',
        price: 80,
        unit: '500g',
        category: 'Milk & Dairy',
        imageUrl: '/images/dairy.jpg',
    },
    {
        id: '4',
        name: 'Farm Eggs',
        description: 'Free-range eggs from local farms',
        price: 90,
        unit: 'dozen',
        category: 'Daily Essentials',
        imageUrl: '/images/milk-bottle.jpg',
    },
    {
        id: '5',
        name: 'Butter (Unsalted)',
        description: 'Premium quality butter made from pure cream',
        price: 95,
        unit: '500g',
        category: 'Milk & Dairy',
        imageUrl: '/images/dairy.jpg',
    },
    {
        id: '6',
        name: 'Fresh Tomatoes',
        description: 'Locally sourced ripe tomatoes',
        price: 40,
        unit: 'kg',
        category: 'Vegetables',
        imageUrl: '/images/vegetables.jpg',
        badge: 'Fresh',
    },
    {
        id: '7',
        name: 'Paneer (Cottage Cheese)',
        description: 'Fresh homemade paneer, protein-rich',
        price: 110,
        unit: '500g',
        category: 'Milk & Dairy',
        imageUrl: '/images/dairy.jpg',
    },
    {
        id: '8',
        name: 'Mixed Vegetables',
        description: 'Assorted fresh vegetables bundle',
        price: 150,
        unit: 'kg',
        category: 'Vegetables',
        imageUrl: '/images/vegetables.jpg',
    },
];

const CATEGORIES = ['All', 'Milk & Dairy', 'Vegetables', 'Daily Essentials'];

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState(FALLBACK_PRODUCTS);
    const [loading, setLoading] = useState(true);
    const [usingAPI, setUsingAPI] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        loadProducts();
    }, [selectedCategory, searchQuery]);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (selectedCategory !== 'All') {
                // Convert to slug format
                params.category = selectedCategory.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
            }
            if (searchQuery) {
                params.search = searchQuery;
            }

            const response = await productAPI.getAll(params);
            if (response.success && response.data) {
                setProducts(response.data);
                setUsingAPI(true);
            } else {
                setProducts(FALLBACK_PRODUCTS);
                setUsingAPI(false);
            }
        } catch (error) {
            console.log('API not available, using fallback data');
            // Filter fallback products
            let filtered = FALLBACK_PRODUCTS;
            if (selectedCategory !== 'All') {
                filtered = filtered.filter((p) => p.category === selectedCategory);
            }
            if (searchQuery) {
                filtered = filtered.filter(
                    (p) =>
                        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.description.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }
            setProducts(filtered);
            setUsingAPI(false);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = (productId: string) => {
        const product = products.find((p) => p.id === productId);
        if (product) {
            addItem({
                id: productId,
                productId: productId,
                name: product.name,
                price: product.price,
                unit: product.unit,
                imageUrl: product.imageUrl,
                category: product.category,
            });
        }
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    {/* Page Header */}
                    <div className={styles.pageHeader}>
                        <h1 className={styles.title}>All Products</h1>
                        <p className={styles.subtitle}>
                            Fresh groceries delivered to your doorstep
                            {!usingAPI && <span className={styles.offlineIndicator}> (Demo Mode)</span>}
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className={styles.searchSection}>
                        <div className={styles.searchBar}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search for products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={styles.searchInput}
                            />
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className={styles.filterSection}>
                        <div className={styles.categoryFilters}>
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    className={`${styles.filterButton} ${selectedCategory === category ? styles.filterButtonActive : ''
                                        }`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className={styles.resultCount}>
                            {loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''}`}
                        </div>
                    </div>

                    {/* Products Grid */}
                    {loading ? (
                        <div className={styles.loadingState}>
                            <div className={styles.spinner}>⏳</div>
                            <p>Loading products...</p>
                        </div>
                    ) : (
                        <div className={styles.productGrid}>
                            {products.map((product) => (
                                <ProductCard key={product.id} {...product} onAddToCart={handleAddToCart} />
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && products.length === 0 && (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyStateIcon}>🔍</div>
                            <h2 className={styles.emptyStateTitle}>No products found</h2>
                            <p className={styles.emptyStateText}>Try adjusting your search or filters</p>
                            <Button
                                variant="primary"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All');
                                }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
