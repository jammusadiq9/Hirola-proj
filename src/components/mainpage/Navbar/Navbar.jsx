import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';  // useNavigate import kiya
import logoImg from '../../../assets/1.webp';
import './Navbar.css';
import CartSidebar from '../Cartsidebar/Cartsidebar';

const Navbar = () => {
  const navigate = useNavigate();  // navigate hook use kiya
  const [cartOpen, setCartOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // 📌 LOCAL STORAGE SE CART ITEMS LAO
  useEffect(() => {
    const loadCartItems = () => {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    };

    // Pehli baar load karo
    loadCartItems();

    // 📌 STORAGE CHANGE HO TO UPDATE KARO
    const handleStorageChange = () => {
      loadCartItems();
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Wishlist page par navigate karne ka function
  const goToWishlist = () => {
    navigate('/wishlist');
  };

  return (
    <>
      <nav className="main-navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <img src={logoImg} alt="hiraola logo" className="logo-image" />
          </div>

          <ul className="navbar-menu">
            <li><Link to="/" className="nav-link">HOME</Link></li>
            <li><Link to="/shop" className="nav-link">SHOP</Link></li>
            <li><Link to="/blog" className="nav-link">BLOG</Link></li>

            {/* DROPDOWN - PAGES */}
            <li 
              className="dropdown-parent"
              onMouseEnter={() => setPagesDropdownOpen(true)}
              onMouseLeave={() => setPagesDropdownOpen(false)}
            >
              <span className="nav-link dropdown-toggle">PAGES ▾</span>
              {pagesDropdownOpen && (
                <div className="pages-dropdown">
                  <Link to="/my-account" onClick={() => setPagesDropdownOpen(false)}>My Account</Link>
                  <Link to="/login" onClick={() => setPagesDropdownOpen(false)}>Login | Register</Link>
                  <Link to="/wishlist" onClick={() => setPagesDropdownOpen(false)}>Wishlist</Link>
                  <Link to="/cart" onClick={() => setPagesDropdownOpen(false)}>Cart</Link>
                  <Link to="/checkout" onClick={() => setPagesDropdownOpen(false)}>Checkout</Link>
                
                  <Link to="/error" onClick={() => setPagesDropdownOpen(false)}>404 Error</Link>
                
                </div>
              )}
            </li>

            <li><Link to="/about" className="nav-link">ABOUT US</Link></li>
            <li><Link to="/contact" className="nav-link">CONTACT</Link></li>
          </ul>

          <div className="navbar-icons">
            {/* ❤️ HEART ICON - CLICK PAR WISHLIST PAGE PAR JAYEGA */}
            <button 
              className="icon-btn" 
              aria-label="Favourite"
              onClick={goToWishlist}  // Click handler add kiya
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            
            <button className="icon-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
            
            {/* 🛒 CART ICON WITH COUNT BADGE */}
            <button className="icon-btn cart-icon-wrapper" aria-label="Cart" onClick={() => setCartOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
            </button>
          </div>
        </div>
      </nav>
      
      {/* 📦 CART SIDEBAR - CART ITEMS PASS KARO */}
      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
      />
    </>
  );
};

export default Navbar;