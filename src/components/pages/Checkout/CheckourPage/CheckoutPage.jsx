import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems } from '../../../../utils/cartUtils';
import "./CheckoutPage.css";

function CheckoutPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = getCartItems();
    if (storedCart.length === 0) {
      navigate('/cart'); // Redirect to cart if empty
    }
    setCartItems(storedCart);
  }, [navigate]);

  // Form state for billing details
  const [billingDetails, setBillingDetails] = useState({
    country: "Bangladesh",
    firstName: "",
    lastName: "",
    company: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    email: "",
    phone: "",
    createAccount: false,
    shipDifferent: false,
    orderNotes: ""
  });

  // Form validation errors
  const [errors, setErrors] = useState({});

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBillingDetails({
      ...billingDetails,
      [name]: type === "checkbox" ? checked : value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!billingDetails.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!billingDetails.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!billingDetails.address1.trim()) {
      newErrors.address1 = "Address is required";
    }
    if (!billingDetails.city.trim()) {
      newErrors.city = "City is required";
    }
    if (!billingDetails.state.trim()) {
      newErrors.state = "State is required";
    }
    if (!billingDetails.zip.trim()) {
      newErrors.zip = "ZIP code is required";
    }
    if (!billingDetails.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(billingDetails.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!billingDetails.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    return newErrors;
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Calculate shipping (free over $100)
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + shipping + tax;

  // Handle Place Order click
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error
      const firstError = document.querySelector('.error-message');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Order Details:", {
        billing: billingDetails,
        items: cartItems,
        subtotal,
        shipping,
        tax,
        total
      });
      
      // Clear cart
      localStorage.removeItem('cart');
      
      alert("🎉 Order placed successfully! Thank you for your purchase.");
      navigate('/order-confirmation');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <div className="breadcrumb">
          <span onClick={() => navigate('/cart')}>Cart</span> / <span>Checkout</span>
        </div>
      </div>

      <div className="checkout-container">
        {/* Billing Details */}
        <div className="billing-section">
          <div className="section-header">
            <h2>Billing Details</h2>
            <span className="step-indicator">Step 1 of 2</span>
          </div>

          <form className="billing-form" onSubmit={handlePlaceOrder}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  Country <span className="required">*</span>
                </label>
                <select
                  name="country"
                  value={billingDetails.country}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option>Bangladesh</option>
                  <option>Pakistan</option>
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                  <option>Canada</option>
                </select>
              </div>
            </div>

            <div className="form-row two-columns">
              <div className="form-group">
                <label>
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={billingDetails.firstName}
                  onChange={handleInputChange}
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label>
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  value={billingDetails.lastName}
                  onChange={handleInputChange}
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company Name (Optional)</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  value={billingDetails.company}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Address <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="address1"
                  placeholder="Street address"
                  value={billingDetails.address1}
                  onChange={handleInputChange}
                  className={errors.address1 ? 'error' : ''}
                />
                {errors.address1 && <span className="error-message">{errors.address1}</span>}
                <input
                  type="text"
                  name="address2"
                  placeholder="Apartment, suite, unit (optional)"
                  value={billingDetails.address2}
                  onChange={handleInputChange}
                  className="mt-2"
                />
              </div>
            </div>

            <div className="form-row three-columns">
              <div className="form-group">
                <label>
                  City <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  placeholder="New York"
                  value={billingDetails.city}
                  onChange={handleInputChange}
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label>
                  State <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  placeholder="NY"
                  value={billingDetails.state}
                  onChange={handleInputChange}
                  className={errors.state ? 'error' : ''}
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label>
                  ZIP Code <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="zip"
                  placeholder="10001"
                  value={billingDetails.zip}
                  onChange={handleInputChange}
                  className={errors.zip ? 'error' : ''}
                />
                {errors.zip && <span className="error-message">{errors.zip}</span>}
              </div>
            </div>

            <div className="form-row two-columns">
              <div className="form-group">
                <label>
                  Email <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={billingDetails.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>
                  Phone <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 234 567 8900"
                  value={billingDetails.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="createAccount"
                  checked={billingDetails.createAccount}
                  onChange={handleInputChange}
                />
                <span className="checkbox-text">Create an account for faster checkout</span>
              </label>
            </div>

            <div className="form-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="shipDifferent"
                  checked={billingDetails.shipDifferent}
                  onChange={handleInputChange}
                />
                <span className="checkbox-text">Ship to a different address</span>
              </label>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Order Notes (Optional)</label>
                <textarea
                  name="orderNotes"
                  placeholder="Notes about your order, e.g. special delivery instructions"
                  value={billingDetails.orderNotes}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-section">
          <div className="section-header">
            <h2>Your Order</h2>
            <span className="step-indicator">Step 2 of 2</span>
          </div>

          <div className="order-summary-card">
            {/* Order Items */}
            <div className="order-items">
              <h3>Order Items ({cartItems.length})</h3>
              {cartItems.map((item) => (
                <div className="order-item" key={item.id}>
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                  </div>
                  <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="price-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'free-shipping' : ''}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              
              <div className="price-row">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              
              <div className="price-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
              <h3>Payment Method</h3>
              
              <label className="payment-option">
                <input type="radio" name="payment" defaultChecked />
                <div className="payment-details">
                  <span className="payment-name">Direct Bank Transfer</span>
                  <p className="payment-description">
                    Make your payment directly into our bank account. Use your Order ID as reference.
                  </p>
                </div>
              </label>

              <label className="payment-option">
                <input type="radio" name="payment" />
                <div className="payment-details">
                  <span className="payment-name">Cheque Payment</span>
                </div>
              </label>

              <label className="payment-option">
                <input type="radio" name="payment" />
                <div className="payment-details">
                  <span className="payment-name">PayPal</span>
                  <div className="payment-icons">
                    <span>PayPal</span>
                    <span>Visa</span>
                    <span>Mastercard</span>
                  </div>
                </div>
              </label>
            </div>

            {/* Place Order Button */}
            <button 
              className="place-order-btn"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                'Place Order'
              )}
            </button>

            <p className="secure-checkout">
              🔒 Secure Checkout - SSL Encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;