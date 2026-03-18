import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart, getCartItems } from '../../../utils/cartUtils';
import { addToWishlist } from '../../../utils/wishlistUtils';
import CartSidebar from '../Cartsidebar/Cartsidebar';
import QuickViewModal from '../../Quickview-modal/Quick-view';

import img1 from '../../../assets/Jewllery/1-1.webp';
import img2 from '../../../assets/Jewllery/1-2.webp';
import img3 from '../../../assets/Jewllery/1-3.webp';
import img1Hover from '../../../assets/Jewllery/1-2 (1).webp';
import img2Hover from '../../../assets/Jewllery/1-3.webp';
import img3Hover from '../../../assets/Jewllery/1-4.webp';
import img4 from '../../../assets/Jewllery/1-4.webp';
import img5 from '../../../assets/Jewllery/1-5.webp';
import img6 from '../../../assets/Jewllery/1-6.webp';
import img7 from '../../../assets/Jewllery/1-7.webp';
import img8 from '../../../assets/Jewllery/1-8.webp';
import img9 from '../../../assets/Jewllery/1-9.webp';

import './Hotdeal.css';

const allProducts = [
  { id: 1, category: 'Necklaces', title: 'Necklace 1', price: '£90', image: img1, hoverImage: img1Hover, label: 'NEW' },
  { id: 2, category: 'Necklaces', title: 'Necklace 2', price: '£80', image: img2, hoverImage: img2Hover, label: 'SALE' },
  { id: 3, category: 'Necklaces', title: 'Necklace 3', price: '£70', image: img3, hoverImage: img3Hover, label: 'SALE' },
  { id: 4, category: 'Necklaces', title: 'Necklace 4', price: '£120', image: img4, hoverImage: img1Hover, label: 'NEW' },
  { id: 5, category: 'Necklaces', title: 'Necklace 5', price: '£60', image: img5, hoverImage: img2Hover, label: 'SALE' },
  { id: 6, category: 'Earrings', title: 'Earring 1', price: '£45', image: img6, hoverImage: img3Hover, label: 'NEW' },
  { id: 7, category: 'Earrings', title: 'Earring 2', price: '£55', image: img7, hoverImage: img1Hover, label: 'SALE' },
  { id: 11, category: 'Bracelet', title: 'Bracelet 1', price: '£50', image: img2, hoverImage: img2Hover, label: 'NEW' },
  { id: 16, category: 'Anklet', title: 'Anklet 1', price: '£35', image: img7, hoverImage: img1Hover, label: 'NEW' },
];

const productsPerPage = 4;

const HotDealsProduct = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Necklaces');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [wishlistItems, setWishlistItems] = useState([]);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useEffect(() => {
    const storedCart = getCartItems();
    setCartItems(storedCart);
    
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlistItems(storedWishlist);
  }, []);

  useEffect(() => {
    const filtered = allProducts.filter(p => p.category === selectedCategory);
    setFilteredProducts(filtered);
    setCurrentIndex(0);
  }, [selectedCategory]);

  const handleAddToCart = (product, e) => {
    if(e){ e.preventDefault(); e.stopPropagation(); }

    const cartProduct = {
      ...product,
      name: product.title,
      quantity: 1,
      price: typeof product.price === 'string' ? parseFloat(product.price.replace('£','')) : product.price
    };

    const updatedCart = addToCart(cartProduct);
    setCartItems(updatedCart);
    setIsCartOpen(true);

    setNotificationMessage(`${product.title} added to cart!`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);

    if(isQuickViewOpen) setIsQuickViewOpen(false);
  };

  const handleAddToWishlist = (product, e) => {
    if(e) {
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
      category: product.category,
      label: product.label
    };

    const updatedWishlist = addToWishlist(wishlistProduct);
    setWishlistItems(updatedWishlist);
    
    alert(`${product.title} added to wishlist`);
  };

  const handleQuickView = (product, e) => {
    if(e){ e.preventDefault(); e.stopPropagation(); }
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => setIsQuickViewOpen(false);
  const closeCart = () => setIsCartOpen(false);

  const maxIndex = Math.max(0, filteredProducts.length - productsPerPage);
  const nextSlide = () => setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  const cardWidthPercent = 100 / productsPerPage;

  return (
    <section className="hotdeal-section">
      {showNotification && (
        <div className="cart-notification">
          <span>✅ {notificationMessage}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="hotdeal-header-row">
        <div className="hotdeal-tabs-nav">
          <div className="hotdeal-tabs">
            {['Necklaces', 'Earrings', 'Bracelet', 'Anklet'].map(cat => (
              <button
                key={cat}
                className={`hotdeal-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hotdeal-nav-buttons">
            <button className="hotdeal-nav-btn" onClick={prevSlide}>‹</button>
            <button className="hotdeal-nav-btn" onClick={nextSlide}>›</button>
          </div>
        </div>
      </div>

      {/* Products Carousel */}
      <div className="hotdeal-products-wrapper">
        <div
          className="hotdeal-products-grid"
          style={{
            transform: `translateX(calc(-${currentIndex} * (${cardWidthPercent}% + 1rem)))`,
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="hotdeal-card"
              style={{ flex: `0 0 ${cardWidthPercent}%` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="hotdeal-image-wrapper">
                {product.label && (
                  <span className={`hotdeal-label ${product.label === 'NEW' ? 'brown' : 'red'}`}>
                    {product.label}
                  </span>
                )}

                <img
                  src={hoveredIndex === index && product.hoverImage ? product.hoverImage : product.image}
                  alt={product.title}
                  className="hotdeal-image"
                />

                {/* Hover Icons */}
                <div className="hotdeal-hover-icons">
                  <button aria-label="Quick View" onClick={(e) => handleQuickView(product, e)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>

                  <button aria-label="Add to Cart" onClick={(e) => handleAddToCart(product, e)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="hotdeal-info">
                <h3 className="hotdeal-title-card">{product.title}</h3>
                
                {/* Price Row with Heart */}
                <div className="hotdeal-price-row">
                  <span className="hotdeal-current-price">{product.price}</span>
                  <span 
                    className="hotdeal-heart" 
                    onClick={(e) => handleAddToWishlist(product, e)}
                    title="Add to wishlist"
                  >
                    ♡
                  </span>
                </div>
                
                <div className="hotdeal-rating">
                  {[...Array(5)].map((_, i) => <span key={i} className="star">☆</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <CartSidebar open={isCartOpen} onClose={closeCart} cartItems={cartItems} />

      {/* Quick View Modal */}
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

export default HotDealsProduct;