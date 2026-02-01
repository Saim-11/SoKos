import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, LogOut, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import './Account.css';

const Account = () => {
    const navigate = useNavigate();
    const { user, logout, isAuthenticated } = useAuth();
    const { getOrdersByUser } = useOrders();
    const [activeTab, setActiveTab] = useState('orders');

    if (!isAuthenticated) {
        navigate('/login');
        return null;
    }

    const orders = getOrdersByUser(user.id);

    return (
        <div className="account-page">
            <div className="container">
                <div className="account-header">
                    <h1>My Account</h1>
                    <p>Welcome back, {user.firstName}!</p>
                </div>
                <div className="account-layout">
                    <aside className="account-sidebar">
                        <nav className="account-nav">
                            <button className={`account-nav-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                                <Package size={18} /><span>Orders</span>
                            </button>
                            <button className={`account-nav-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                                <User size={18} /><span>Profile</span>
                            </button>
                            <button className="account-nav-link logout-btn" onClick={() => { logout(); navigate('/'); }}>
                                <LogOut size={18} /><span>Logout</span>
                            </button>
                        </nav>
                    </aside>
                    <main className="account-content">
                        {activeTab === 'orders' && (
                            <div className="account-section">
                                <h2>Order History</h2>
                                {orders.length > 0 ? (
                                    <div className="orders-list">
                                        {orders.map(order => (
                                            <div key={order.id} className="order-card">
                                                <div className="order-header">
                                                    <div>
                                                        <span className="order-id">{order.id}</span>
                                                        <div className="order-date" style={{ fontSize: '0.875rem', color: 'var(--soft-gray)', marginTop: '4px' }}>
                                                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                                year: 'numeric',
                                                                month: 'long',
                                                                day: 'numeric'
                                                            })}
                                                        </div>
                                                    </div>
                                                    <span className={`order-status ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <div className="order-body">
                                                    <div className="order-info">
                                                        {order.items?.length || 0} items
                                                    </div>
                                                    <div className="order-footer">
                                                        <span className="order-total">Total: Rs. {order.total.toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="no-orders">
                                        <ShoppingBag size={48} />
                                        <h3>No orders yet</h3>
                                        <Link to="/shop" className="btn btn-primary mt-lg">Shop Now</Link>
                                    </div>
                                )}
                            </div>
                        )}
                        {activeTab === 'profile' && (
                            <div className="account-section">
                                <h2>Profile</h2>
                                <div className="profile-card">
                                    <div className="profile-info-group">
                                        <label className="profile-label">Full Name</label>
                                        <div className="profile-value">{user.firstName} {user.lastName}</div>
                                    </div>
                                    <div className="profile-info-group">
                                        <label className="profile-label">Email Address</label>
                                        <div className="profile-value">{user.email}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Account;
