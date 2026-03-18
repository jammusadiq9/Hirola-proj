import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { removeFromCart, getCartItems } from "../../../utils/cartUtils";
import "./CartSidebar.css";

const CartSidebar = ({ open, onClose, cartItems: initialCartItems = [] }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(initialCartItems);

  // Sync localStorage updates (for cross-tab updates)
  useEffect(() => {
    const handleCartUpdate = () => setCartItems(getCartItems());
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  // Update cart if parent prop changes
  useEffect(() => {
    setCartItems(initialCartItems);
  }, [initialCartItems]);

  // Subtotal calculation
  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.price || 0;
    const quantity = item.quantity || 1;
    return sum + price * quantity;
  }, 0);

  // Image function
  const getImageUrl = (item) => {
    if (item.images && item.images[0]) return item.images[0];
    if (item.image) return item.image;
    return "https://via.placeholder.com/80";
  };

  const handleViewCart = () => {
    navigate("/cart");
    onClose();
  };

  const handleCheckout = () => {
    navigate("/checkout");
    onClose();
  };

  const handleRemoveItem = (id) => {
    const updatedCart = removeFromCart(id);
    setCartItems(updatedCart);
  };

  return (
    <>
      {open && <div className="cart-overlay" onClick={onClose} />}

      <div className={`cart-sidebar ${open ? "open" : ""}`}>
        <div className="cart-header">
          <h3>Shopping Cart</h3>
          <span className="close-btn" onClick={onClose}>✕</span>
        </div>

        <div className="cart-items-container">
          {cartItems.length === 0 ? (
            <p className="empty-cart-message">Your cart is empty</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="cart-item" key={item.id || index}>
                <img
                  src={getImageUrl(item)}
                  alt={item.title || item.name || "Product"}
                  className="cart-item-image"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/80"; }}
                />

                <div className="cart-item-details">
                  <p className="cart-item-title">{item.title || item.name || "Product"}</p>
                  <span className="cart-item-price">
                    {item.quantity || 1} × £{item.price ? item.price.toFixed(2) : "0.00"}
                  </span>
                </div>

                {/* Delete button */}
                <button
                  className="cart-item-remove"
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remove item"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="subtotal">
            <span>Subtotal</span>
            <span>£{subtotal.toFixed(2)}</span>
          </div>

          <button className="cart-btn view-cart-btn" onClick={handleViewCart}>
            VIEW CART
          </button>
          <button className="cart-btn checkout-btn" onClick={handleCheckout}>
            CHECKOUT
          </button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;