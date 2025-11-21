import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedEMI, setSelectedEMI] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://onefi-backend-8e9j.onrender.com/api/products/${id}`);
        const data = await response.json();
        
        if (data.success) {
          setProductData(data.data);
          if (data.data.variants.items.length > 0) {
            setSelectedVariant(data.data.variants.items[0]);
          }
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError('Error connecting to server: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [id]);

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
    setSelectedImage(0);
  };

  const handleEMISelect = (emiOption) => {
    setSelectedEMI(emiOption);
    setShowCheckout(true);
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
  };

  const handleProceedPayment = () => {
    alert('Proceeding to payment...');
    // Add payment processing logic here
  };

  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">{error}</div>
        <button onClick={() => navigate('/')} className="back-button">
          Back to Products
        </button>
      </div>
    );
  }

  if (!productData) {
    return <div className="error">No product data available</div>;
  }

  const { product, pricing, variants, emi, availability, best_price } = productData;

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Products
      </button>

      <div className="product-detail-content">
        {/* Top Section - Image Gallery and EMI Options (50% each) */}
        <div className="top-section">
          {/* Image Gallery - Left 50% */}
          <div className="image-section">
            <div className="image-header">
              <h5 className="image-product-name">{selectedVariant?.name || product.name}</h5>
            </div>
            <div className="main-image">
              <img 
                src={selectedVariant?.images[selectedImage] || ''} 
                alt={selectedVariant?.name || product.name}
              />
            </div>
            <div className="variant-thumbnails-section">
              <h4>Available in {variants.items.length} finishes</h4>
              <div className="variant-thumbnails">
                {variants.items.map((variant) => (
                  <div 
                    key={variant.id}
                    className={`variant-thumbnail ${selectedVariant?.id === variant.id ? 'active' : ''} ${!variant.inStock ? 'out-of-stock' : ''}`}
                    onClick={() => variant.inStock && handleVariantSelect(variant)}
                  >
                    <img
                      src={variant.images[0]}
                      alt={variant.name}
                    />
                    <div className="variant-thumbnail-info">
                      <span className="variant-thumbnail-name">{variant.name}</span>
                      <span className="variant-thumbnail-price">₹{variant.price.toLocaleString()}</span>
                      {!variant.inStock && <span className="variant-out-badge">Out of Stock</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* EMI Options - Right 50% */}
          <div className="emi-section">
            {emi.available ? (
              <>
                {best_price && (
                  <div className="price-section">
                    <div className="effective-price">₹{best_price.effectivePrice.toLocaleString()}</div>
                    <div className="actual-price">₹{selectedVariant?.price.toLocaleString()}</div>
                  </div>
                )}
                <div className="emi-heading">EMI Plans backed by mutual funds</div>
                <div className="emi-options">
                  {emi.options.map((option, index) => (
                    <div 
                      key={index} 
                      className={`emi-card ${selectedEMI?.tenure === option.tenure ? 'selected' : ''}`}
                      onClick={() => handleEMISelect(option)}
                    >
                      <div className="emi-line-1">
                        ₹{option.monthlyPayment.toLocaleString()} x {option.tenure} months
                        <span className="emi-interest">{option.interestRate}% interest</span>
                      </div>
                      {option.cashback > 0 && (
                        <div className="emi-line-2">
                          Additional cashback of ₹{option.cashback}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-emi">
                <h3>EMI Not Available</h3>
                <p>EMI options are not available for this product.</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section - All Product Details */}
        <div className="bottom-section">
          <div className="product-info">
            <div className="product-header">
              <span className="product-brand">{product.brand}</span>
              <span className="product-category">{product.category}</span>
            </div>
            
            <h1 className="product-title">{selectedVariant?.name || product.name}</h1>
            
            <div className="pricing-info">
              <span className="price-range">{pricing.display}</span>
              <span className="currency">{pricing.currency}</span>
            </div>

            {/* Availability */}
            <div className="availability-info">
              <span className={`stock-status ${availability.inStock ? 'in-stock' : 'out-of-stock'}`}>
                {availability.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </span>
              <span className="stock-count">
                {availability.totalStock} units available across {availability.variantsAvailable} variants
              </span>
            </div>

            {/* Variants */}
            <div className="variants-section">
              <h3>Select Variant</h3>
              <div className="variants-grid">
                {variants.items.map((variant) => (
                  <div
                    key={variant.id}
                    className={`variant-card ${selectedVariant?.id === variant.id ? 'selected' : ''} ${!variant.inStock ? 'unavailable' : ''}`}
                    onClick={() => variant.inStock && handleVariantSelect(variant)}
                  >
                    <div className="variant-name">{variant.name}</div>
                    <div className="variant-price">₹{variant.price.toLocaleString()}</div>
                    <div className="variant-stock">
                      {variant.inStock ? `${variant.stock} in stock` : 'Out of Stock'}
                    </div>
                    {!variant.inStock && <div className="unavailable-badge">Unavailable</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Variant Details */}
            {selectedVariant && (
              <div className="variant-details">
                <h3>Product Details</h3>
                <p className="description">{selectedVariant.description}</p>
                <div className="sku">SKU: {selectedVariant.sku}</div>
                
                <div className="specifications">
                  <h4>Specifications</h4>
                  {Object.entries(selectedVariant.specifications).map(([category, specs]) => (
                    <div key={category} className="spec-category">
                      <h5>{category.charAt(0).toUpperCase() + category.slice(1)}</h5>
                      <ul>
                        {Object.entries(specs).map(([key, value]) => (
                          <li key={key}>
                            <span className="spec-key">{key}:</span>
                            <span className="spec-value">{value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Popup */}
      {showCheckout && selectedEMI && (
        <div className="checkout-overlay" onClick={handleCloseCheckout}>
          <div className="checkout-popup" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={handleCloseCheckout}>×</button>
            
            <h2>Checkout Details</h2>
            
            <div className="checkout-content">
              <div className="checkout-section">
                <h3>Product Information</h3>
                <div className="checkout-info">
                  <p><strong>Product:</strong> {selectedVariant?.name}</p>
                  <p><strong>Brand:</strong> {product.brand}</p>
                  <p><strong>Price:</strong> ₹{selectedVariant?.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="checkout-section">
                <h3>EMI Plan Selected</h3>
                <div className="checkout-info">
                  <p><strong>Monthly Payment:</strong> ₹{selectedEMI.monthlyPayment.toLocaleString()}</p>
                  <p><strong>Tenure:</strong> {selectedEMI.tenure} months</p>
                  <p><strong>Interest Rate:</strong> {selectedEMI.interestRate}%</p>
                  {selectedEMI.cashback > 0 && (
                    <p className="cashback-text"><strong>Cashback:</strong> ₹{selectedEMI.cashback.toLocaleString()}</p>
                  )}
                  <p><strong>Total Amount:</strong> ₹{selectedEMI.totalAmount.toLocaleString()}</p>
                </div>
              </div>

              <div className="checkout-section payment-breakdown">
                <h3>Payment Details</h3>
                <div className="checkout-info">
                  <div className="payment-row">
                    <span>First EMI Payment:</span>
                    <span className="payment-amount">₹{selectedEMI.monthlyPayment.toLocaleString()}</span>
                  </div>
                  <div className="payment-row">
                    <span>Total Payments:</span>
                    <span className="payment-amount">{selectedEMI.tenure} months</span>
                  </div>
                  <div className="payment-row total-row">
                    <span>Total to be paid:</span>
                    <span className="payment-amount">₹{selectedEMI.totalAmount.toLocaleString()}</span>
                  </div>
                  {best_price && (
                    <div className="payment-row savings-row">
                      <span>You save:</span>
                      <span className="savings-amount">₹{best_price.savings.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              <button className="proceed-button" onClick={handleProceedPayment}>
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
