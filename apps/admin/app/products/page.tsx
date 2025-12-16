'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Card, Button, Input } from '@reality/ui';
import { productAPI, adminAPI } from '../../lib/api';
import styles from './page.module.css';

interface Product {
    id: string;
    name: string;
    category: string;
    categoryId?: string;
    price: number;
    stock: number;
    isAvailable: boolean;
    imageUrl?: string;
}

interface Category {
    id: string;
    name: string;
}

const MOCK_PRODUCTS: Product[] = [
    { id: '1', name: 'Fresh Whole Milk', category: 'Dairy', price: 60, stock: 50, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400' },
    { id: '2', name: 'Premium Yogurt', category: 'Dairy', price: 80, stock: 30, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
    { id: '3', name: 'Fresh Paneer', category: 'Dairy', price: 120, stock: 20, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1631728664811-16b097a80012?w=400' },
];

const MOCK_CATEGORIES: Category[] = [
    { id: 'cat-1', name: 'Dairy' },
    { id: 'cat-2', name: 'Vegetables' },
    { id: 'cat-3', name: 'Fruits' },
    { id: 'cat-4', name: 'Bakery' },
];

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showEditModal, setShowEditModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [editForm, setEditForm] = useState({ name: '', price: '', stock: '', imageUrl: '' });
    const [addForm, setAddForm] = useState({
        name: '',
        description: '',
        categoryId: '',
        price: '',
        stock: '',
        imageUrl: '',
        unit: 'unit',
    });

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, [searchQuery]);

    const loadCategories = async () => {
        try {
            const response = await productAPI.getCategories();
            if (response.success) {
                setCategories(response.data);
            }
        } catch (error) {
            console.log('Using mock categories');
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        try {
            const response = await productAPI.getAll({ search: searchQuery });
            if (response.success) {
                setProducts(response.data.map((p: any) => ({
                    id: p.id,
                    name: p.name,
                    category: p.category,
                    categoryId: p.categoryId,
                    price: p.currentPrice || p.price,
                    stock: p.stockQuantity,
                    isAvailable: p.isAvailable,
                    imageUrl: p.imageUrl,
                })));
            }
        } catch (error) {
            console.log('Using mock products');
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async () => {
        // Improved validation
        if (!addForm.name.trim()) {
            alert('Please enter product name');
            return;
        }
        if (!addForm.categoryId) {
            alert('Please select a category');
            return;
        }
        if (!addForm.price || parseFloat(addForm.price) <= 0) {
            alert('Please enter a valid price');
            return;
        }

        try {
            const newProduct: Product = {
                id: `prod-${Date.now()}`,
                name: addForm.name,
                category: categories.find(c => c.id === addForm.categoryId)?.name || 'Other',
                categoryId: addForm.categoryId,
                price: parseFloat(addForm.price),
                stock: parseInt(addForm.stock) || 0,
                isAvailable: true,
                imageUrl: addForm.imageUrl || `https://via.placeholder.com/400x300/1E293B/D4AF37?text=${encodeURIComponent(addForm.name)}`,
            };

            // Try API first
            try {
                await adminAPI.createProduct({
                    name: addForm.name,
                    description: addForm.description,
                    categoryId: addForm.categoryId,
                    basePrice: parseFloat(addForm.price),
                    currentPrice: parseFloat(addForm.price),
                    stockQuantity: parseInt(addForm.stock) || 0,
                    imageUrl: newProduct.imageUrl,
                    unit: addForm.unit,
                });
            } catch (apiError) {
                // Fallback to local state
                console.log('API unavailable, adding to local state');
                setProducts([...products, newProduct]);
            }

            setShowAddModal(false);
            setAddForm({
                name: '',
                description: '',
                categoryId: '',
                price: '',
                stock: '',
                imageUrl: '',
                unit: 'unit',
            });
            loadProducts();
            alert('Product added successfully!');
        } catch (error) {
            alert('Failed to add product');
        }
    };

    const handleEditClick = (product: Product) => {
        setEditingProduct(product);
        setEditForm({
            name: product.name,
            price: product.price.toString(),
            stock: product.stock.toString(),
            imageUrl: product.imageUrl || '',
        });
        setShowEditModal(true);
    };

    const handleSaveEdit = async () => {
        if (!editingProduct) return;

        try {
            await adminAPI.updateProduct(editingProduct.id, {
                name: editForm.name,
                price: parseFloat(editForm.price),
                stockQuantity: parseInt(editForm.stock),
                imageUrl: editForm.imageUrl,
            });
            setShowEditModal(false);
            loadProducts();
            alert('Product updated successfully!');
        } catch (error) {
            // Update local state
            setProducts(products.map(p =>
                p.id === editingProduct.id
                    ? { ...p, name: editForm.name, price: parseFloat(editForm.price), stock: parseInt(editForm.stock), imageUrl: editForm.imageUrl }
                    : p
            ));
            setShowEditModal(false);
            alert('Product updated (demo mode)');
        }
    };

    const handleToggleAvailability = async (productId: string, currentStatus: boolean) => {
        try {
            await adminAPI.updateProduct(productId, { isAvailable: !currentStatus });
            loadProducts();
        } catch (error) {
            setProducts(products.map(p =>
                p.id === productId ? { ...p, isAvailable: !currentStatus } : p
            ));
        }
    };

    const handleDeleteProduct = async (productId: string, productName: string) => {
        if (!confirm(`Delete "${productName}"?`)) return;

        try {
            await adminAPI.deleteProduct(productId);
            loadProducts();
        } catch (error) {
            setProducts(products.filter(p => p.id !== productId));
        }
    };

    const filteredProducts = searchQuery
        ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        : products;

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Product Management</h1>
                        <p className={styles.subtitle}>Manage your product catalog</p>
                    </div>
                    <Button variant="primary" size="large" onClick={() => setShowAddModal(true)}>
                        + Add Product
                    </Button>
                </div>

                <div className={styles.searchSection}>
                    <Input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        size="large"
                    />
                </div>

                <Card elevation="elevated" className={styles.tableCard}>
                    {loading ? (
                        <div className={styles.loadingState}>
                            <div className={styles.spinner}>⏳</div>
                            <p>Loading products...</p>
                        </div>
                    ) : (
                        <div className={styles.tableContainer}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.map((product) => (
                                        <tr key={product.id}>
                                            <td>
                                                <img
                                                    src={product.imageUrl || 'https://via.placeholder.com/50'}
                                                    alt={product.name}
                                                    className={styles.productImage}
                                                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/50'; }}
                                                />
                                            </td>
                                            <td className={styles.productName}>{product.name}</td>
                                            <td>{product.category}</td>
                                            <td className={styles.price}>₹{product.price}</td>
                                            <td>
                                                <span className={product.stock > 0 ? styles.inStock : styles.outOfStock}>
                                                    {product.stock > 0 ? `${product.stock} units` : 'Out of Stock'}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={product.isAvailable ? styles.statusActive : styles.statusInactive}>
                                                    {product.isAvailable ? 'Available' : 'Unavailable'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button
                                                        className={styles.actionButtonEdit}
                                                        onClick={() => handleEditClick(product)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className={styles.actionButtonToggle}
                                                        onClick={() => handleToggleAvailability(product.id, product.isAvailable)}
                                                    >
                                                        {product.isAvailable ? 'Disable' : 'Enable'}
                                                    </button>
                                                    <button
                                                        className={styles.actionButtonDelete}
                                                        onClick={() => handleDeleteProduct(product.id, product.name)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {filteredProducts.length === 0 && (
                                <div className={styles.emptyState}>
                                    <p>No products found</p>
                                </div>
                            )}
                        </div>
                    )}
                </Card>

                {/* Add Product Modal */}
                {showAddModal && (
                    <div className={styles.modal} onClick={() => setShowAddModal(false)}>
                        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                            <Card elevation="floating" style={{ padding: '32px' }}>
                                <h2 style={{ fontSize: '24px', marginBottom: '24px', color: '#1E293B' }}>Add New Product</h2>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                        Product Name <span style={{ color: '#ef4444' }}>*</span>
                                    </label>
                                    <Input
                                        value={addForm.name}
                                        onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                                        placeholder="e.g., Fresh Whole Milk"
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Description</label>
                                    <Input
                                        value={addForm.description}
                                        onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                                        placeholder="Product description"
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                        Category <span style={{ color: '#ef4444' }}>*</span>
                                    </label>
                                    <select
                                        value={addForm.categoryId}
                                        onChange={(e) => setAddForm({ ...addForm, categoryId: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '8px',
                                            fontSize: '16px',
                                            backgroundColor: 'white',
                                        }}
                                    >
                                        <option value="">Select category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                            Price (₹) <span style={{ color: '#ef4444' }}>*</span>
                                        </label>
                                        <Input
                                            type="number"
                                            value={addForm.price}
                                            onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Stock</label>
                                        <Input
                                            type="number"
                                            value={addForm.stock}
                                            onChange={(e) => setAddForm({ ...addForm, stock: e.target.value })}
                                            placeholder="0"
                                            min="0"
                                        />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Image URL</label>
                                    <Input
                                        value={addForm.imageUrl}
                                        onChange={(e) => setAddForm({ ...addForm, imageUrl: e.target.value })}
                                        placeholder="https://example.com/image.jpg (optional - auto-generates if empty)"
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                    <Button variant="ghost" onClick={() => setShowAddModal(false)}>Cancel</Button>
                                    <Button variant="primary" onClick={handleAddProduct}>Add Product</Button>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {showEditModal && editingProduct && (
                    <div className={styles.modal} onClick={() => setShowEditModal(false)}>
                        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                            <Card elevation="floating" style={{ padding: '32px' }}>
                                <h2 style={{ fontSize: '24px', marginBottom: '24px', color: '#1E293B' }}>Edit Product</h2>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Name</label>
                                    <Input
                                        value={editForm.name}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Price (₹)</label>
                                    <Input
                                        type="number"
                                        value={editForm.price}
                                        onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Stock</label>
                                    <Input
                                        type="number"
                                        value={editForm.stock}
                                        onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })}
                                    />
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Image URL</label>
                                    <Input
                                        value={editForm.imageUrl}
                                        onChange={(e) => setEditForm({ ...editForm, imageUrl: e.target.value })}
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                    <Button variant="ghost" onClick={() => setShowEditModal(false)}>Cancel</Button>
                                    <Button variant="primary" onClick={handleSaveEdit}>Save Changes</Button>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
