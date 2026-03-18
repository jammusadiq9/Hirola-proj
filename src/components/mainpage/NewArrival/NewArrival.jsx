import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart, getCartItems } from '../../../utils/cartUtils';
import { addToWishlist } from '../../../utils/wishlistUtils'; // Import wishlist utils

import img1 from '../../../assets/Jewllery/1-1.webp';
import img2 from '../../../assets/Jewllery/1-2.webp';
import img3 from '../../../assets/Jewllery/1-3.webp';
import img4 from '../../../assets/Jewllery/1-4.webp';
import img5 from '../../../assets/Jewllery/1-5.webp';
import img6 from '../../../assets/Jewllery/1-6.webp';
import img7 from '../../../assets/Jewllery/1-7.webp';
import img8 from '../../../assets/Jewllery/1-8.webp';
import img9 from '../../../assets/Jewllery/1-9.webp';
import img1Hover from '../../../assets/Jewllery/1-2 (1).webp';
import img2Hover from '../../../assets/Jewllery/1-3.webp';
import img3Hover from '../../../assets/Jewllery/1-4.webp';
import img4Hover from '../../../assets/Jewllery/1-5.webp';
import img5Hover from '../../../assets/Jewllery/1-6.webp';

import QuickViewModal from '../../Quickview-modal/Quick-view';
import CartSidebar from "../Cartsidebar/Cartsidebar";
import './NewArrival.css';

const NewArrival = () => {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [wishlistItems, setWishlistItems] = useState([]); // Add wishlist state

  // Quick View states
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const allProducts = [
    {
      id: 1,
      label: 'NEW',
      labelColor: 'brown',
      image: img1,
      hoverImage: img1Hover,
      title: 'Work Lamp Silver Proin he...',
      price: '£135.20',
      originalPrice: null,
      brand: 'Brand 1',
      rating: 4
    },
    {
      id: 2,
      label: 'SALE',
      labelColor: 'red',
      image: img2,
      hoverImage: img2Hover,
      title: 'Vitra Sunburst Clock pret...',
      price: '£1199.60',
      originalPrice: null,
      brand: 'Brand 2',
      rating: 5
    },
    {
      id: 3,
      label: 'NEW',
      labelColor: 'brown',
      image: img3,
      hoverImage: img3Hover,
      title: 'Light Inverted Pendant Qu...',
      price: '£110.00',
      originalPrice: '£110.00',
      brand: 'Brand 3',
      rating: 3
    },
    {
      id: 4,
      label: 'NEW',
      labelColor: 'brown',
      image: img4,
      hoverImage: img4Hover,
      title: 'JWDA Penant Lamp Brshed',
      price: '£602.00',
      originalPrice: null,
      brand: 'Brand 1',
      rating: 4
    },
    {
      id: 5,
      label: 'NEW',
      labelColor: 'brown',
      image: img5,
      hoverImage: img5Hover,
      title: 'Suspensions Aplomb Large ...',
      price: '£602.00',
      originalPrice: null,
      brand: 'Brand 2',
      rating: 5
    },
    {
      id: 6,
      label: 'NEW',
      labelColor: 'brown',
      image: img6,
      hoverImage: img1,
      title: 'Product 6 Title...',
      price: '£350.00',
      originalPrice: null,
      brand: 'Brand 3',
      rating: 4
    },
    {
      id: 7,
      label: 'NEW',
      labelColor: 'brown',
      image: img7,
      hoverImage: img2,
      title: 'Product 7 Title...',
      price: '£450.00',
      originalPrice: null,
      brand: 'Brand 1',
      rating: 3
    },
    {
      id: 8,
      label: 'SALE',
      labelColor: 'red',
      image: img8,
      hoverImage: img3,
      title: 'Product 8 Title...',
      price: '£280.00',
      originalPrice: null,
      brand: 'Brand 2',
      rating: 5
    },
    {
      id: 9,
      label: 'NEW',
      labelColor: 'brown',
      image: img9,
      hoverImage: img4,
      title: 'Product 9 Title...',
      price: '£520.00',
      originalPrice: null,
      brand: 'Brand 3',
      rating: 4
    }
  ];

  // Load cart and wishlist from localStorage
  useEffect(() => {
    const storedCart = getCartItems();
    setCartItems(storedCart);
    
    // Load wishlist
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlistItems(storedWishlist);
  }, []);

  // Add to cart handler
  const handleAddToCart = (product, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const cartProduct = {
      ...product,
      name: product.title || product.name,
      image: product.image || (product.images && product.images[0]),
      quantity: 1,
      price: typeof product.price === 'string' 
        ? parseFloat(product.price.replace('£', '')) 
        : product.price
    };

    const updatedCart = addToCart(cartProduct);
    setCartItems(updatedCart);

    // OPEN CART SIDEBAR
    setIsCartOpen(true);

    // Notification
    setNotificationMessage(`${product.title} added to cart!`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  // Wishlist handler
  const handleAddToWishlist = (product, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const wishlistProduct = {
      id: product.id,
      title: product.title,
      price: typeof product.price === 'string' ? parseFloat(product.price.replace('£','')) : product.price,
      image: product.image,
      hoverImage: product.hoverImage,
      images: [product.image, product.hoverImage],
      brand: product.brand,
      label: product.label,
      labelColor: product.labelColor,
      rating: product.rating
    };

    const updatedWishlist = addToWishlist(wishlistProduct);
    setWishlistItems(updatedWishlist);
    
    alert(`${product.title} added to wishlist`);
  };

  // Quick view handlers
  const handleQuickView = (product, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  const closeCart = () => setIsCartOpen(false);

  const productsPerPage = 5;
  const maxIndex = Math.max(0, allProducts.length - productsPerPage);

  const nextSlide = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  return (
    <section className="new-arrival-section">
      {/* Notification */}
      {showNotification && (
        <div className="cart-notification">
          <span>✅ {notificationMessage}</span>
        </div>
      )}

      <div className="new-arrival-container">
        <div className="section-header">
          <h2 className="section-title">NEW ARRIVAL</h2>
          <div className="section-arrows">
            <button className="arrow-btn arrow-left" onClick={prevSlide}>‹</button>
            <button className="arrow-btn arrow-right" onClick={nextSlide}>›</button>
          </div>
        </div>

        <div className="products-wrapper">
          <div 
            className="products-grid"
            style={{
              transform: `translateX(calc(-${currentIndex} * (100% / ${productsPerPage} + 1rem)))`,
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            {allProducts.map((product, index) => (
              <div
                key={product.id}
                className="product-card"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="product-image-wrapper">
                  {product.label && (
                    <span className={`product-label ${product.labelColor}`}>
                      {product.label}
                    </span>
                  )}
                  <img
                    src={hoveredIndex === index && product.hoverImage ? product.hoverImage : product.image}
                    alt={product.title}
                    className="product-image"
                  />

                  {/* Hover Icons */}
                  <div className="product-hover-icons">
                    <button 
                      aria-label="Quick View" 
                      onClick={(e) => handleQuickView(product, e)}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </button>

                    <button 
                      aria-label="Add to Cart" 
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  
                  {/* Price Row with Heart */}
                  <div className="product-price-row">
                    <div className="product-price">
                      {product.originalPrice && (
                        <span className="original-price">{product.originalPrice}</span>
                      )}
                      <span className="current-price">{product.price}</span>
                    </div>
                    <span 
                      className="product-heart" 
                      onClick={(e) => handleAddToWishlist(product, e)}
                      title="Add to wishlist"
                    >
                      ♡
                    </span>
                  </div>
                  
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < product.rating ? 'filled' : ''}`}>☆</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CART SIDEBAR */}
      <CartSidebar open={isCartOpen} onClose={closeCart} cartItems={cartItems} />

      {/* QUICK VIEW MODAL */}
      {isQuickViewOpen && quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={closeQuickView}
          onAddToCart={handleAddToCart}
        />
      )}
    </section>
  );
};

export default NewArrival;