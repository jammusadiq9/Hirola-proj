import React from "react";
import "./Quick-view.css";

const QuickViewModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  // Helper function to get product image safely
  const getProductImage = () => {
    // Agar images array hai (ShopProduct wala case)
    if (product.images && product.images.length > 0) {
      return product.images[0];
    }
    // Agar image property hai (NewArrival wala case)
    if (product.image) {
      return product.image;
    }
    // Agar hoverImage property hai
    if (product.hoverImage) {
      return product.hoverImage;
    }
    // Fallback image (agar kuch nahi milta)
    return 'https://via.placeholder.com/300';
  };

  // Helper function to get product price safely
  const getProductPrice = () => {
    if (product.price) {
      // Agar price string hai aur £ already hai
      if (typeof product.price === 'string' && product.price.includes('£')) {
        return product.price;
      }
      // Agar price string hai but £ nahi hai
      if (typeof product.price === 'string') {
        return `£${product.price}`;
      }
      // Agar price number hai
      return `£${product.price}`;
    }
    return '£0.00';
  };

  // Helper function to get numeric price for calculations
  const getNumericPrice = () => {
    if (product.price) {
      if (typeof product.price === 'number') {
        return product.price;
      }
      if (typeof product.price === 'string') {
        // Remove £ symbol and convert to number
        const numericPrice = parseFloat(product.price.replace('£', ''));
        return isNaN(numericPrice) ? 0 : numericPrice;
      }
    }
    return 0;
  };

  // Helper function to get product rating safely
  const getProductRating = () => {
    return product.rating || 0;
  };

  // Helper function to get product title safely
  const getProductTitle = () => {
    return product.title || 'Product Title';
  };

  // Helper function to get original price (agar ho to)
  const getOriginalPrice = () => {
    if (product.originalPrice) {
      if (typeof product.originalPrice === 'string' && product.originalPrice.includes('£')) {
        return product.originalPrice;
      }
      return `£${product.originalPrice}`;
    }
    return null;
  };

  // Add to cart handler with proper product formatting
  const handleAddToCartClick = () => {
    // Create a properly formatted product object for cart
    const cartProduct = {
      id: product.id,
      name: getProductTitle(),
      title: getProductTitle(), // Add both for compatibility
      price: getNumericPrice(),
      image: getProductImage(),
      images: product.images || [getProductImage()],
      quantity: 1,
      // Include any other relevant product data
      brand: product.brand,
      rating: product.rating,
      label: product.label,
      labelColor: product.labelColor
    };

    // Call the onAddToCart function with the formatted product
    onAddToCart(cartProduct);
    
    // Close the modal after adding to cart
    onClose();
  };

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        <button className="quickview-close-btn" onClick={onClose}>×</button>
        
        <img 
          src={getProductImage()} 
          alt={getProductTitle()} 
          className="quickview-img" 
        />
        
        <h3>{getProductTitle()}</h3>
        
        <div className="quickview-price-section">
          {getOriginalPrice() && (
            <span className="quickview-original-price">{getOriginalPrice()}</span>
          )}
          <p className="quickview-price">{getProductPrice()}</p>
        </div>
        
        <div className="quickview-rating">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < getProductRating() ? 'star filled' : 'star'}>
              {i < getProductRating() ? '★' : '☆'}
            </span>
          ))}
          <span className="rating-text">({getProductRating()} / 5)</span>
        </div>

        {/* Product badge agar ho to */}
        {product.label && (
          <span className={`quickview-badge ${product.labelColor}`}>
            {product.label}
          </span>
        )}

        {/* Brand agar ho to */}
        {product.brand && (
          <p className="quickview-brand">Brand: {product.brand}</p>
        )}

        <button
          className="quickview-add-btn"
          onClick={handleAddToCartClick}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default QuickViewModal;