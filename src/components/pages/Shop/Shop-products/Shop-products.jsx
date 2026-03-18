import React, { useState, useEffect } from "react";
import CartSidebar from "../../../mainpage/Cartsidebar/Cartsidebar";
import "./Shop-Products.css";
import QuickViewModal from "../../../Quickview-modal/Quick-view";
import { getCartItems, addToCart } from '../../../../utils/cartUtils';
import { addToWishlist } from '../../../../utils/wishlistUtils';

import img1 from '../../../../assets/Jewllery/1-1.webp';
import img2 from '../../../../assets/Jewllery/1-2.webp';
import img3 from '../../../../assets/Jewllery/1-3.webp';
import img1Hover from '../../../../assets/Jewllery/1-2 (1).webp';
import img2Hover from '../../../../assets/Jewllery/1-3.webp';
import img3Hover from '../../../../assets/Jewllery/1-4.webp';

const ShopProduct = () => {
  const products = [
    { id: 1, title: "Flash Furniture Alonza Series", price: 90, rating: 4, images: [img1, img1Hover], badge: null, brand: "Brand 1" },
    { id: 2, title: "Global Knives Professional", price: 60, rating: 3, images: [img2, img2Hover], badge: "SALE", brand: "Brand 2" },
    { id: 3, title: "Luxury Gold Ring", price: 76, rating: 5, images: [img3, img3Hover], badge: null, brand: "Brand 3" },
    // Add more products as needed
  ];

  const brands = [
    { id: 1, name: "Brand 1" },
    { id: 2, name: "Brand 2" },
    { id: 3, name: "Brand 3" },
  ];

  const [sortOption, setSortOption] = useState("default");
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [maxPrice, setMaxPrice] = useState(100);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useEffect(() => {
    const storedCart = getCartItems();
    setCartItems(storedCart);
  }, []);

  const filteredProducts = products.filter(p => (!selectedBrand || p.brand === selectedBrand) && p.price <= maxPrice);
  const sortedProducts = [...filteredProducts].sort((a, b) => sortOption === "low" ? a.price - b.price : sortOption === "high" ? b.price - a.price : 0);

  const handleAddToCart = (product) => {
    const updatedCart = addToCart(product);
    setCartItems(updatedCart);
    setIsCartOpen(true);
  };

  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    alert(`${product.title} added to wishlist`);
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => setIsQuickViewOpen(false);
  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="shop-wrapper">
      {/* LEFT SIDEBAR */}
      <div className="shop-left">
        <div className="shop-box">
          <h3>PRICE</h3>
          <input type="range" min="20" max="100" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          <p>Price : $20 - ${maxPrice}</p>
        </div>
        <div className="shop-box">
          <h3>BRAND</h3>
          <ul>
            <li onClick={() => setSelectedBrand(null)}>All Brands</li>
            {brands.map(b => <li key={b.id} onClick={() => setSelectedBrand(b.name)}>{b.name}</li>)}
          </ul>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="shop-right">
        <div className="shop-topbar">
          <div>Sort By:</div>
          <select onChange={e => setSortOption(e.target.value)}>
            <option value="default">Relevance</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>
        </div>

        <div className="shop-products">
          {sortedProducts.map(product => (
            <div className="shop-card" key={product.id}>
              <div className="shop-card-img">
                {product.badge && <span className="shop-badge-sale">{product.badge}</span>}
                <img src={product.images[0]} className="shop-img-main" alt="" />
                <img src={product.images[1]} className="shop-img-hover" alt="" />
                <div className="new-product-hover-icons">
                  <button aria-label="Quick View" onClick={() => handleQuickView(product)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>

                  <button aria-label="Add to Cart" onClick={() => handleAddToCart(product)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="shop-card-body">
                <h4>{product.title}</h4>
                <div className="shop-price-row">
                  <span>£{product.price}</span>
                  <span 
                    className="shop-heart" 
                    onClick={() => handleAddToWishlist(product)}
                    style={{ cursor: 'pointer', color: 'red' }}
                  >
                    ♡
                  </span>
                </div>
                <div className="shop-stars">{"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}</div>
              </div>
            </div>
          ))}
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
    </div>
  );
};

export default ShopProduct;