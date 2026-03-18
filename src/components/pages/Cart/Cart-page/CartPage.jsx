// CartPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems, removeFromCart, updateQuantity } from '../../../../utils/cartUtils';
import "./CartPage.css";

function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const storedCart = getCartItems();
    setCartItems(storedCart);
  }, []);

  // Remove item from cart
  const handleRemoveFromCart = (id) => {
    const updatedCart = removeFromCart(id);
    setCartItems(updatedCart);
  };

  // Update item quantity
  const handleUpdateQuantity = (id, qty) => {
    if (qty < 1) return;
    const updatedCart = updateQuantity(id, qty);
    setCartItems(updatedCart);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Calculate total items
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Navigate to checkout page
  const goToCheckout = () => {
    navigate("/checkout");
  };

  // Continue shopping
  const continueShopping = () => {
    navigate("/shop");
  };

  return (
    <div className="cartpage-wrapper">
      <div className="cartpage-container">
        {/* Header with breadcrumb */}
        <div className="cartpage-header">
          <h1>Shopping Cart</h1>
          <div className="breadcrumb">
            <span onClick={continueShopping}>Home</span> / <span>Cart</span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet</p>
            <button onClick={continueShopping} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cartpage-content">
            {/* Cart Items Section */}
            <div className="cart-items-section">
              <div className="cart-header">
                <div className="cart-header-row">
                  <div className="header-product">Product</div>
                  <div className="header-price">Price</div>
                  <div className="header-quantity">Quantity</div>
                  <div className="header-total">Total</div>
                  <div className="header-remove"></div>
                </div>
              </div>

              <div className="cart-items">
                {cartItems.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div className="item-product">
                      <div className="item-image">
                        <img 
                          src={item.image || 'https://via.placeholder.com/100x100'} 
                          alt={item.name}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100x100';
                          }}
                        />
                      </div>
                      <div className="item-details">
                        <h3>{item.name}</h3>
                        <p className="item-id">Product ID: #{item.id}</p>
                      </div>
                    </div>

                    <div className="item-price">
                      <span className="price-label">Price:</span>
                      <span className="price-value">${item.price.toFixed(2)}</span>
                    </div>

                    <div className="item-quantity">
                      <span className="qty-label">Qty:</span>
                      <div className="quantity-controls">
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="qty-btn minus"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          min="1"
                          onChange={(e) => handleUpdateQuantity(item.id, Number(e.target.value))}
                          className="quantity-input"
                        />
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="qty-btn plus"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="item-total">
                      <span className="total-label">Total:</span>
                      <span className="total-value">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <div className="item-remove">
                      <button 
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="remove-btn"
                        title="Remove item"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Summary Section */}
            <div className="cart-summary-section">
              <div className="summary-card">
                <h2>Order Summary</h2>
                
                <div className="summary-row">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free-shipping">Free</span>
                </div>
                
                <div className="summary-row">
                  <span>Tax (10%)</span>
                  <span>${(subtotal * 0.1).toFixed(2)}</span>
                </div>
                
                <div className="summary-total">
                  <span>Total</span>
                  <span>${(subtotal * 1.1).toFixed(2)}</span>
                </div>

                <div className="promo-code">
                  <input 
                    type="text" 
                    placeholder="Promo code"
                    className="promo-input"
                  />
                  <button className="apply-promo">Apply</button>
                </div>

                <button className="checkout-btn" onClick={goToCheckout}>
                  Proceed to Checkout
                </button>

                <button className="continue-shopping" onClick={continueShopping}>
                  ← Continue Shopping
                </button>

                <div className="payment-methods">
                  <p>We accept:</p>
                  <div className="payment-icons">
                    <span>Visa</span>
                    <span>Mastercard</span>
                    <span>PayPal</span>
                    <span>Amex</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;