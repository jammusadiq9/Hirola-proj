// src/utils/wishlistUtils.js

// 📌 LOCAL STORAGE SE WISHLIST READ KARNA
export const getWishlistItems = () => {
  try {
    const storedWishlist = localStorage.getItem('wishlist');
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  } catch (error) {
    console.error("Error reading wishlist from localStorage:", error);
    return [];
  }
};

// 📌 LOCAL STORAGE ME WISHLIST SAVE KARNA
export const saveWishlistItems = (items) => {
  try {
    localStorage.setItem('wishlist', JSON.stringify(items));
    window.dispatchEvent(new Event('wishlistUpdated'));
  } catch (error) {
    console.error("Error saving wishlist to localStorage:", error);
  }
};

// 📌 WISHLIST ME PRODUCT ADD KARNA (Fixed - Now adds multiple products)
export const addToWishlist = (product) => {
  try {
    const currentWishlist = getWishlistItems();
    
    // Check if product already exists in wishlist
    const existingItemIndex = currentWishlist.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      // Product already exists, don't add duplicate
      console.log("Product already in wishlist");
      return currentWishlist;
    }
    
    // Create new wishlist item
    const newItem = {
      id: product.id,
      title: product.title || product.name || 'Product',
      price: typeof product.price === 'string' 
        ? parseFloat(product.price.replace('£', '')) 
        : product.price || 0,
      image: product.images ? product.images[0] : (product.image || ''),
    };
    
    // Add new item to existing wishlist
    const updatedWishlist = [...currentWishlist, newItem];
    saveWishlistItems(updatedWishlist);
    return updatedWishlist;
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    return getWishlistItems();
  }
};

// 📌 WISHLIST SE PRODUCT REMOVE KARNA
export const removeFromWishlist = (id) => {
  try {
    const currentWishlist = getWishlistItems();
    const updatedWishlist = currentWishlist.filter(item => item.id !== id);
    saveWishlistItems(updatedWishlist);
    return updatedWishlist;
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    return getWishlistItems();
  }
};

// 📌 CHECK IF PRODUCT IS IN WISHLIST
export const isInWishlist = (id) => {
  try {
    const wishlist = getWishlistItems();
    return wishlist.some(item => item.id === id);
  } catch (error) {
    console.error("Error checking wishlist:", error);
    return false;
  }
};

// 📌 WISHLIST CLEAR KARNA
export const clearWishlist = () => {
  try {
    localStorage.removeItem('wishlist');
    window.dispatchEvent(new Event('wishlistUpdated'));
    return [];
  } catch (error) {
    console.error("Error clearing wishlist:", error);
    return [];
  }
};