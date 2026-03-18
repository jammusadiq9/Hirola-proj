import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getWishlistItems, removeFromWishlist, clearWishlist } from '../../../../utils/wishlistUtils';
import { addToCart } from '../../../../utils/cartUtils';
import './WishlistPage.css';

const WishlistPage = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
    const listener = () => loadWishlist();
    window.addEventListener('wishlistUpdated', listener);
    return () => window.removeEventListener('wishlistUpdated', listener);
  }, []);

  const loadWishlist = () => {
    setWishlist(getWishlistItems());
  };

  const handleRemove = (id) => {
    const updated = removeFromWishlist(id);
    setWishlist(updated);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      const updated = clearWishlist();
      setWishlist(updated);
    }
  };

  const handleAddToCart = (item) => {
    const cartItem = {
      id: item.id,
      title: item.title,
      name: item.title,
      price: item.price,
      image: item.image,
      quantity: 1
    };
    addToCart(cartItem);
    // Optional: Remove from wishlist after adding to cart
    // handleRemove(item.id);
    alert(`${item.title} added to cart!`);
  };

  const continueShopping = () => {
    navigate('/shop');
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        <div className="wishlist-breadcrumb">
          <span onClick={continueShopping}>Home</span> / <span>Wishlist</span>
        </div>
      </div>

      <div className="wishlist-content">
        {wishlist.length === 0 ? (
          <div className="wishlist__empty">
            <div className="wishlist__empty-icon">❤️</div>
            <h3>Your wishlist is empty</h3>
            <p>Save your favorite items here and shop them later!</p>
            <button onClick={continueShopping} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="wishlist-stats">
              <div className="wishlist-count">
                <span>{wishlist.length}</span> items in your wishlist
              </div>
              <button onClick={handleClearAll} className="clear-wishlist-btn">
                Clear Wishlist
              </button>
            </div>

            <table className="wishlist__table">
              <thead>
                <tr>
                  <th>Remove</th>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {wishlist.map(item => (
                  <tr key={item.id} className="wishlist__row">
                    <td>
                      <button 
                        onClick={() => handleRemove(item.id)} 
                        className="wishlist__remove-btn"
                        title="Remove from wishlist"
                      >
                        🗑️
                      </button>
                    </td>
                    <td>
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="wishlist__image"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80';
                        }}
                      />
                    </td>
                    <td className="wishlist__product-name">{item.title}</td>
                    <td className="wishlist__price">£{item.price?.toFixed(2)}</td>
                    <td>
                      <div className="wishlist__actions">
                        <button 
                          onClick={() => handleAddToCart(item)}
                          className="wishlist__add-to-cart"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;