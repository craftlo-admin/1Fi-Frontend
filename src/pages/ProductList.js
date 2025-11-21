import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://onefi-backend-8e9j.onrender.com/api/products');
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data);
        setFilteredProducts(data.data);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => product.category === category);
      setFilteredProducts(filtered);
    }
  };

  const getCategories = () => {
    const categories = [...new Set(products.map(product => product.category))];
    return ['All', ...categories];
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="product-list-container">
      <header className="header">
        <h1>1Fi Store</h1>
        <p>Total Products: {products.length}</p>
      </header>

      {/* Category Filter */}
      <div className="filter-section">
        <h3>Filter by Category:</h3>
        <div className="category-filters">
          {getCategories().map((category) => (
            <button
              key={category}
              className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="filter-count">Showing {filteredProducts.length} products</p>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => handleProductClick(product.id)}
          >
            <div className="product-image">
              <img src={product.thumbnail} alt={product.name} />
              {!product.stock.inStock && (
                <div className="out-of-stock-badge">Out of Stock</div>
              )}
            </div>
            
            <div className="product-info">
              <div className="product-brand">{product.brand}</div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-category">{product.category}</div>
              
              <div className="product-price">
                <span className="price-display">{product.priceRange.display}</span>
              </div>
              
              <div className="product-variants">
                {product.variants.count} variant{product.variants.count > 1 ? 's' : ''} available
                {product.variants.available > 0 && (
                  <span className="in-stock"> • {product.variants.available} in stock</span>
                )}
              </div>
              
              <div className="product-stock">
                Total Stock: {product.stock.total}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
