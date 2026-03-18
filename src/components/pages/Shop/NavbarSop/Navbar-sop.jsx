import React from "react";
import { Link } from "react-router-dom";
import "./Navbar-sop.css";

const ShopNavbar = () => {
  // Cart icon SVG component (same as product cards)
  const CartIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  );

  return (
    <div className="shop-navbar">
      <div className="shop-navbar-container">

        <ul className="shop-nav-links">
          <li><Link to="/" className="Sopnav-link">HOME</Link></li>
          <li><Link to="/shop" className="Sopnav-link">SHOP</Link></li>
          <li><Link to="/blog" className="Sopnav-link">BLOG</Link></li>

          {/* DROPDOWN */}
          <li className="dropdown-parent">
            <span className="Sopnav-link dropdown-toggle">PAGES ▾</span>
            <div className="pages-dropdown">
              <Link to="/my-account">My Account</Link>
              <Link to="/login">Login | Register</Link>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/checkout">Checkout</Link>
             
              <Link to="/error">404 Error</Link>

            </div>
          </li>

          <li><Link to="/about" className="Sopnav-link">ABOUT US</Link></li>
          <li><Link to="/contact" className="Sopnav-link">CONTACT</Link></li>
        </ul>

        <div className="shop-nav-icons">
          {/* Wishlist Icon - Links to wishlist page */}
          <Link to="/wishlist" className="wishlist-icon" style={{ textDecoration: 'none', color: 'white' ,background:'transparent'}}>
            ♡
          </Link>

          {/* Cart Icon - Links to cart page with SVG icon same as product cards */}
          <Link to="/cart" className="cart-icon" style={{ position: 'relative' }}>
            <CartIcon />
            {/* Optional: Add cart count badge */}
            {/* <span className="cart-badge">3</span> */}
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ShopNavbar;