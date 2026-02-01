import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, Package } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Shop.css';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { products, categories } = useProducts();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [sortBy, setSortBy] = useState('featured');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    useEffect(() => {
        const category = searchParams.get('category');
        if (category) {
            setSelectedCategory(category);
        }
    }, [searchParams]);

    const filteredProducts = products
        .filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = !selectedCategory || product.category === selectedCategory;
            const matchesMinPrice = !priceRange.min || product.price >= parseFloat(priceRange.min);
            const matchesMaxPrice = !priceRange.max || product.price <= parseFloat(priceRange.max);

            return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'newest':
                    return b.isNew ? 1 : -1;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return b.featured ? 1 : -1;
            }
        });

    const handleCategoryChange = (category) => {
        setSelectedCategory(category === selectedCategory ? '' : category);
        if (category === selectedCategory) {
            searchParams.delete('category');
        } else {
            searchParams.set('category', category);
        }
        setSearchParams(searchParams);
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('');
        setPriceRange({ min: '', max: '' });
        setSortBy('featured');
        setSearchParams({});
    };

    return (
        <div className="shop-page">
            <div className="container">
                <div className="shop-header">
                    <h1>Shop All Products</h1>
                    <p>Discover our complete collection of premium cosmetics</p>
                </div>

                <button
                    className="mobile-filter-toggle"
                    onClick={() => setIsMobileFilterOpen(true)}
                >
                    <Filter size={18} /> Filters
                </button>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className={`shop-sidebar ${isMobileFilterOpen ? 'open' : ''}`}>
                        <button
                            className="close-filters-btn"
                            onClick={() => setIsMobileFilterOpen(false)}
                            style={{ display: isMobileFilterOpen ? 'block' : 'none' }}
                        >
                            <X size={24} />
                        </button>

                        {/* Search */}
                        <div className="filter-section">
                            <h3><Search size={16} /> Search</h3>
                            <div className="search-input-wrapper">
                                <Search size={18} />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="filter-section">
                            <h3><Filter size={16} /> Categories</h3>
                            <div className="filter-options">
                                {categories.map(category => (
                                    <label
                                        key={category}
                                        className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedCategory === category}
                                            onChange={() => handleCategoryChange(category)}
                                        />
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="filter-section">
                            <h3>💰 Price Range</h3>
                            <div className="price-range">
                                <div className="price-inputs">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={priceRange.min}
                                        onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                                    />
                                    <span>to</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={priceRange.max}
                                        onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Clear Filters */}
                        <button className="clear-filters-btn" onClick={clearFilters}>
                            Clear All Filters
                        </button>
                    </aside>

                    {/* Main Content */}
                    <main className="shop-main">
                        <div className="shop-toolbar">
                            <span className="results-count">
                                Showing {filteredProducts.length} products
                            </span>
                            <div className="sort-select">
                                <label>Sort by:</label>
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                    <option value="featured">Featured</option>
                                    <option value="newest">Newest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Best Rating</option>
                                </select>
                            </div>
                        </div>

                        <div className="shop-products-grid">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))
                            ) : (
                                <div className="no-products">
                                    <Package size={64} />
                                    <h3>No products found</h3>
                                    <p>Try adjusting your filters or search terms</p>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Shop;
