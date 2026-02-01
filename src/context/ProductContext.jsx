import { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

// Sample products data with PKR prices
const initialProducts = [
    {
        id: 1,
        name: "Velvet Rose Lipstick",
        price: 7800,
        originalPrice: 9800,
        category: "lips",
        description: "A luxurious matte lipstick with a velvety finish. Long-lasting formula that keeps your lips hydrated all day.",
        images: ["/images/lipstick.png"],
        rating: 4.8,
        reviews: 124,
        stock: 50,
        featured: true,
        isNew: true,
        colors: ["Rose Red", "Nude Pink", "Berry"],
        ingredients: "Vitamin E, Jojoba Oil, Shea Butter"
    },
    {
        id: 2,
        name: "Luminous Foundation",
        price: 12600,
        category: "face",
        description: "Lightweight, buildable coverage foundation with a luminous satin finish. Infused with hyaluronic acid for all-day hydration.",
        images: ["/images/foundation.png"],
        rating: 4.9,
        reviews: 256,
        stock: 30,
        featured: true,
        isNew: false,
        shades: ["Fair", "Light", "Medium", "Tan", "Deep"],
        ingredients: "Hyaluronic Acid, Vitamin C, SPF 30"
    },
    {
        id: 3,
        name: "Midnight Eyeshadow Palette",
        price: 14560,
        category: "eyes",
        description: "12-shade eyeshadow palette featuring rich, pigmented shades from soft mattes to brilliant shimmers.",
        images: ["/images/eyeshadow.png"],
        rating: 4.7,
        reviews: 189,
        stock: 25,
        featured: true,
        isNew: true,
        ingredients: "Talc-free, Paraben-free, Cruelty-free"
    },
    {
        id: 4,
        name: "Rose Petal Blush",
        price: 8960,
        category: "face",
        description: "Silky smooth powder blush that blends effortlessly for a natural, rosy glow.",
        images: ["/images/blush.png"],
        rating: 4.6,
        reviews: 98,
        stock: 40,
        featured: false,
        isNew: false,
        colors: ["Peach", "Rose", "Coral", "Mauve"],
        ingredients: "Rose Extract, Vitamin E"
    },
    {
        id: 5,
        name: "Hydra Glow Serum",
        price: 19040,
        category: "skincare",
        description: "Advanced hydrating serum with hyaluronic acid and vitamin C for a radiant, youthful complexion.",
        images: ["/images/serum.png"],
        rating: 4.9,
        reviews: 312,
        stock: 20,
        featured: true,
        isNew: false,
        size: "30ml",
        ingredients: "Hyaluronic Acid, Vitamin C, Niacinamide"
    },
    {
        id: 6,
        name: "Silk Setting Spray",
        price: 6720,
        category: "face",
        description: "Lightweight setting spray that locks in makeup for up to 16 hours while adding a dewy finish.",
        images: ["/images/setting-spray.png"],
        rating: 4.5,
        reviews: 167,
        stock: 60,
        featured: false,
        isNew: true,
        size: "100ml",
        ingredients: "Aloe Vera, Green Tea Extract"
    },
    {
        id: 7,
        name: "Volume Boost Mascara",
        price: 6160,
        category: "eyes",
        description: "Buildable, clump-free mascara that delivers dramatic volume and length.",
        images: ["/images/mascara.png"],
        rating: 4.4,
        reviews: 203,
        stock: 45,
        featured: false,
        isNew: false,
        colors: ["Black", "Brown"],
        ingredients: "Biotin, Castor Oil"
    },
    {
        id: 8,
        name: "Luxe Lip Gloss",
        price: 5040,
        category: "lips",
        description: "High-shine lip gloss with a non-sticky formula. Enriched with vitamin E for soft, supple lips.",
        images: ["/images/lipgloss.png"],
        rating: 4.6,
        reviews: 145,
        stock: 55,
        featured: true,
        isNew: true,
        colors: ["Clear", "Pink Shimmer", "Berry Burst", "Nude Glow"],
        ingredients: "Vitamin E, Coconut Oil"
    }
];

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Always use fresh initial products to ensure images are correct
        // Clear old cache and use new data
        localStorage.removeItem('sokos_products');
        setProducts(initialProducts);
        localStorage.setItem('sokos_products', JSON.stringify(initialProducts));
        setLoading(false);
    }, []);

    const getProduct = (id) => {
        return products.find(p => p.id === parseInt(id));
    };

    const getFeaturedProducts = () => {
        return products.filter(p => p.featured);
    };

    const getNewProducts = () => {
        return products.filter(p => p.isNew);
    };

    const getProductsByCategory = (category) => {
        return products.filter(p => p.category === category);
    };

    const searchProducts = (query) => {
        const lowercaseQuery = query.toLowerCase();
        return products.filter(p =>
            p.name.toLowerCase().includes(lowercaseQuery) ||
            p.description.toLowerCase().includes(lowercaseQuery) ||
            p.category.toLowerCase().includes(lowercaseQuery)
        );
    };

    const addProduct = (product) => {
        const newProduct = { ...product, id: Date.now() };
        const updatedProducts = [...products, newProduct];
        setProducts(updatedProducts);
        localStorage.setItem('sokos_products', JSON.stringify(updatedProducts));
        return newProduct;
    };

    const updateProduct = (id, updates) => {
        const updatedProducts = products.map(p =>
            p.id === parseInt(id) ? { ...p, ...updates } : p
        );
        setProducts(updatedProducts);
        localStorage.setItem('sokos_products', JSON.stringify(updatedProducts));
    };

    const deleteProduct = (id) => {
        const updatedProducts = products.filter(p => p.id !== parseInt(id));
        setProducts(updatedProducts);
        localStorage.setItem('sokos_products', JSON.stringify(updatedProducts));
    };

    const categories = [...new Set(products.map(p => p.category))];

    return (
        <ProductContext.Provider value={{
            products,
            loading,
            categories,
            getProduct,
            getFeaturedProducts,
            getNewProducts,
            getProductsByCategory,
            searchProducts,
            addProduct,
            updateProduct,
            deleteProduct
        }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};
