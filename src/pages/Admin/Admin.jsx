import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Package, ShoppingCart, Users, DollarSign,
    Plus, Edit, Trash2, X, Sparkles, Search,
    BarChart3, Image, Settings, Bell, Eye,
    TrendingUp, Calendar, Filter
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

const Admin = () => {
    const navigate = useNavigate();
    const { isAdmin, isAuthenticated } = useAuth();
    const { products, addProduct, updateProduct, deleteProduct, categories } = useProducts();
    const { orders, updateOrderStatus } = useOrders();

    const [activeTab, setActiveTab] = useState('dashboard');
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [orderFilter, setOrderFilter] = useState('all');
    const [viewOrder, setViewOrder] = useState(null);

    const [productForm, setProductForm] = useState({
        name: '',
        price: '',
        category: 'lips',
        description: '',
        stock: '',
        featured: false,
        isNew: false
    });

    // Redirect if not admin
    if (!isAuthenticated || !isAdmin) {
        navigate('/login');
        return null;
    }

    // Calculate stats
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const lowStockProducts = products.filter(p => p.stock < 20).length;

    const stats = [
        { icon: <DollarSign size={24} />, value: `Rs. ${totalRevenue.toLocaleString()}`, label: 'Total Revenue', trend: '+12%', color: 'green' },
        { icon: <ShoppingCart size={24} />, value: totalOrders, label: 'Total Orders', trend: '+8%', color: 'blue' },
        { icon: <Package size={24} />, value: products.length, label: 'Products', trend: '0%', color: 'purple' },
        { icon: <Bell size={24} />, value: pendingOrders, label: 'Pending Orders', trend: '-5%', color: 'orange' }
    ];

    const handleAddProduct = () => {
        setEditingProduct(null);
        setProductForm({
            name: '',
            price: '',
            category: 'lips',
            description: '',
            stock: '',
            featured: false,
            isNew: false
        });
        setShowModal(true);
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            price: product.price.toString(),
            category: product.category,
            description: product.description,
            stock: product.stock.toString(),
            featured: product.featured,
            isNew: product.isNew
        });
        setShowModal(true);
    };

    const handleDeleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            deleteProduct(id);
        }
    };

    const handleSubmitProduct = (e) => {
        e.preventDefault();
        const productData = {
            ...productForm,
            price: parseFloat(productForm.price),
            stock: parseInt(productForm.stock),
            rating: editingProduct?.rating || 4.5,
            reviews: editingProduct?.reviews || 0,
            images: editingProduct?.images || []
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
        } else {
            addProduct(productData);
        }
        setShowModal(false);
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredOrders = orderFilter === 'all'
        ? orders
        : orders.filter(o => o.status === orderFilter);

    const getStockStatus = (stock) => {
        if (stock === 0) return { class: 'out-of-stock', text: 'Out of Stock' };
        if (stock < 20) return { class: 'low-stock', text: 'Low Stock' };
        return { class: 'in-stock', text: 'In Stock' };
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: '#f59e0b',
            processing: '#3b82f6',
            shipped: '#8b5cf6',
            delivered: '#10b981'
        };
        return colors[status] || '#6b7280';
    };

    return (
        <div className="admin-page">
            <div className="admin-container">
                {/* Sidebar */}
                <aside className="admin-sidebar">
                    <div className="admin-logo">
                        <Sparkles size={24} />
                        <span>SoKos Admin</span>
                    </div>
                    <nav className="admin-nav">
                        <button className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                            <BarChart3 size={18} /> Dashboard
                        </button>
                        <button className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
                            <Package size={18} /> Products
                        </button>
                        <button className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                            <ShoppingCart size={18} /> Orders
                            {pendingOrders > 0 && <span className="badge">{pendingOrders}</span>}
                        </button>
                        <button className={`admin-nav-item ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>
                            <Users size={18} /> Customers
                        </button>
                        <button className={`admin-nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
                            <TrendingUp size={18} /> Analytics
                        </button>
                        <button className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
                            <Settings size={18} /> Settings
                        </button>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="admin-main">
                    <div className="admin-header">
                        <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                        <div className="admin-header-actions">
                            {activeTab === 'products' && (
                                <button className="btn btn-primary" onClick={handleAddProduct}>
                                    <Plus size={18} /> Add Product
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Dashboard Tab */}
                    {activeTab === 'dashboard' && (
                        <>
                            <div className="admin-stats">
                                {stats.map((stat, index) => (
                                    <div key={index} className={`stat-card stat-${stat.color}`}>
                                        <div className="stat-icon">{stat.icon}</div>
                                        <div className="stat-content">
                                            <h3>{stat.value}</h3>
                                            <p>{stat.label}</p>
                                            <span className={`stat-trend ${stat.trend.startsWith('+') ? 'up' : 'down'}`}>
                                                {stat.trend}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="admin-grid">
                                <div className="admin-card">
                                    <h3>Recent Orders</h3>
                                    <div className="mini-table">
                                        {orders.slice(0, 5).map(order => (
                                            <div key={order.id} className="mini-row">
                                                <span>{order.id}</span>
                                                <span>Rs. {Math.round(order.total).toLocaleString()}</span>
                                                <span className="status-badge" style={{ background: getStatusColor(order.status) }}>
                                                    {order.status}
                                                </span>
                                            </div>
                                        ))}
                                        {orders.length === 0 && <p className="empty-text">No orders yet</p>}
                                    </div>
                                </div>

                                <div className="admin-card">
                                    <h3>Low Stock Products</h3>
                                    <div className="mini-table">
                                        {products.filter(p => p.stock < 20).slice(0, 5).map(product => (
                                            <div key={product.id} className="mini-row">
                                                <span>{product.name}</span>
                                                <span className="stock-warning">{product.stock} left</span>
                                            </div>
                                        ))}
                                        {lowStockProducts === 0 && <p className="empty-text">All products well stocked</p>}
                                    </div>
                                </div>

                                <div className="admin-card full-width">
                                    <h3>Top Selling Products</h3>
                                    <div className="top-products">
                                        {products.slice(0, 4).map((product, index) => (
                                            <div key={product.id} className="top-product-item">
                                                <span className="rank">#{index + 1}</span>
                                                <div className="product-thumb">
                                                    {product.images?.[0] ? (
                                                        <img src={product.images[0]} alt={product.name} />
                                                    ) : (
                                                        <Sparkles size={16} />
                                                    )}
                                                </div>
                                                <div className="product-info">
                                                    <h4>{product.name}</h4>
                                                    <span>Rs. {product.price.toLocaleString()}</span>
                                                </div>
                                                <div className="product-sales">
                                                    <strong>{product.reviews}</strong> reviews
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Products Tab */}
                    {activeTab === 'products' && (
                        <>
                            <div className="admin-toolbar">
                                <div className="admin-search">
                                    <Search size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <span className="result-count">{filteredProducts.length} products</span>
                            </div>

                            <div className="products-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Stock</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredProducts.map(product => {
                                            const stockStatus = getStockStatus(product.stock);
                                            return (
                                                <tr key={product.id}>
                                                    <td>
                                                        <div className="product-cell">
                                                            <div className="product-thumb">
                                                                {product.images?.[0] ? (
                                                                    <img src={product.images[0]} alt={product.name} />
                                                                ) : (
                                                                    <Sparkles size={16} />
                                                                )}
                                                            </div>
                                                            <div className="product-info">
                                                                <h4>{product.name}</h4>
                                                                <span>ID: {product.id}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={{ textTransform: 'capitalize' }}>{product.category}</td>
                                                    <td>Rs. {product.price.toLocaleString()}</td>
                                                    <td>{product.stock}</td>
                                                    <td>
                                                        <span className={`stock-badge ${stockStatus.class}`}>
                                                            {stockStatus.text}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="action-btns">
                                                            <button className="action-btn view" title="View">
                                                                <Eye size={14} />
                                                            </button>
                                                            <button className="action-btn edit" onClick={() => handleEditProduct(product)} title="Edit">
                                                                <Edit size={14} />
                                                            </button>
                                                            <button className="action-btn delete" onClick={() => handleDeleteProduct(product.id)} title="Delete">
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <>
                            <div className="admin-toolbar">
                                <div className="filter-group">
                                    <Filter size={18} />
                                    <select value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)}>
                                        <option value="all">All Orders</option>
                                        <option value="pending">Pending</option>
                                        <option value="processing">Processing</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                    </select>
                                </div>
                                <span className="result-count">{filteredOrders.length} orders</span>
                            </div>

                            <div className="products-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Date</th>
                                            <th>Customer</th>
                                            <th>Items</th>
                                            <th>Total</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredOrders.map(order => (
                                            <tr key={order.id}>
                                                <td><strong>{order.id}</strong></td>
                                                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                                <td>{order.shippingAddress?.firstName || 'Guest'}</td>
                                                <td>{order.items.length} items</td>
                                                <td>Rs. {Math.round(order.total).toLocaleString()}</td>
                                                <td>
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                        className="status-select"
                                                        style={{ borderColor: getStatusColor(order.status) }}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="processing">Processing</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                    </select>
                                                </td>
                                                <td>
                                                    <button
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={() => setViewOrder(order)}
                                                    >
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {filteredOrders.length === 0 && (
                                <div className="empty-state">
                                    <ShoppingCart size={48} />
                                    <h3>No orders found</h3>
                                    <p>Orders will appear here once customers start purchasing.</p>
                                </div>
                            )}
                        </>
                    )}

                    {/* Customers Tab */}
                    {activeTab === 'customers' && (
                        <div className="coming-soon">
                            <Users size={64} />
                            <h2>Customer Management</h2>
                            <p>Customer management features coming soon. Track customer orders, preferences, and engagement.</p>
                        </div>
                    )}

                    {/* Analytics Tab */}
                    {activeTab === 'analytics' && (
                        <div className="coming-soon">
                            <TrendingUp size={64} />
                            <h2>Analytics Dashboard</h2>
                            <p>Detailed analytics and reports coming soon. Track sales trends, popular products, and customer behavior.</p>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="settings-panel">
                            <div className="admin-card">
                                <h3>Store Settings</h3>
                                <div className="settings-form">
                                    <div className="form-group">
                                        <label>Store Name</label>
                                        <input type="text" defaultValue="SoKos Cosmetics" className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label>Store Email</label>
                                        <input type="email" defaultValue="hello@sokos.pk" className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label>Currency</label>
                                        <select className="form-input">
                                            <option value="PKR">PKR (Pakistani Rupee)</option>
                                            <option value="USD">USD (US Dollar)</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Free Shipping Threshold</label>
                                        <input type="number" defaultValue="15000" className="form-input" />
                                    </div>
                                    <button className="btn btn-primary">Save Settings</button>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* Product Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmitProduct}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Product Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={productForm.name}
                                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Price (Rs.)</label>
                                        <input
                                            type="number"
                                            step="1"
                                            className="form-input"
                                            value={productForm.price}
                                            onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Stock</label>
                                        <input
                                            type="number"
                                            className="form-input"
                                            value={productForm.stock}
                                            onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Category</label>
                                    <select
                                        className="form-input"
                                        value={productForm.category}
                                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        className="form-input"
                                        rows={3}
                                        value={productForm.description}
                                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="checkbox-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={productForm.featured}
                                            onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                                        />
                                        Featured Product
                                    </label>
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={productForm.isNew}
                                            onChange={(e) => setProductForm({ ...productForm, isNew: e.target.checked })}
                                        />
                                        New Arrival
                                    </label>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingProduct ? 'Update' : 'Add'} Product
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {viewOrder && (
                <div className="modal-overlay" onClick={() => setViewOrder(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Order Details</h2>
                            <button className="modal-close" onClick={() => setViewOrder(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                    <div>
                                        <strong>Order ID:</strong>
                                        <p>{viewOrder.id}</p>
                                    </div>
                                    <div>
                                        <strong>Date:</strong>
                                        <p>{new Date(viewOrder.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <strong>Status:</strong>
                                        <p style={{ color: getStatusColor(viewOrder.status), textTransform: 'capitalize', fontWeight: 'bold' }}>
                                            {viewOrder.status}
                                        </p>
                                    </div>
                                    <div>
                                        <strong>Total:</strong>
                                        <p style={{ fontWeight: 'bold' }}>Rs. {Math.round(viewOrder.total).toLocaleString()}</p>
                                    </div>
                                </div>
                                <hr style={{ borderColor: '#eee', margin: '20px 0' }} />
                                <h3>Customer Info</h3>
                                <p><strong>Name:</strong> {viewOrder.shippingAddress?.firstName} {viewOrder.shippingAddress?.lastName}</p>
                                <p><strong>Email:</strong> {viewOrder.email || 'N/A'}</p>
                                <p><strong>Address:</strong> {viewOrder.shippingAddress?.address}, {viewOrder.shippingAddress?.city}</p>

                                <hr style={{ borderColor: '#eee', margin: '20px 0' }} />
                                <h3>Items</h3>
                                <div style={{ marginTop: '10px' }}>
                                    {viewOrder.items.map((item, index) => (
                                        <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                                            <div>
                                                <span>{item.quantity}x </span>
                                                <span style={{ fontWeight: '500' }}>{item.name}</span>
                                            </div>
                                            <span>Rs. {item.price.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setViewOrder(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
