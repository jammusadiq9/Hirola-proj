// 📌 LOCAL STORAGE SE CART DATA READ KARNA
export const getCartItems = () => {
  try {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
};

// 📌 LOCAL STORAGE ME CART SAVE KARNA
export const saveCartItems = (items) => {
  try {
    localStorage.setItem('cart', JSON.stringify(items));
    window.dispatchEvent(new Event('cartUpdated'));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

// 📌 CART ME PRODUCT ADD KARNA
export const addToCart = (product) => {
  try {
    const currentCart = getCartItems();
    const price = typeof product.price === 'string'
      ? parseFloat(product.price.replace('£', ''))
      : product.price;

    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
    if (existingItemIndex >= 0) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({
        id: product.id,
        name: product.title || product.name,
        title: product.title || product.name,
        price: price,
        quantity: 1,
        image: product.image || (product.images && product.images[0]),
        images: product.images || [product.image, product.hoverImage].filter(Boolean)
      });
    }

    saveCartItems(currentCart);
    return currentCart;
  } catch (error) {
    console.error("Error adding to cart:", error);
    return getCartItems();
  }
};

// 📌 CART SE PRODUCT REMOVE KARNA
export const removeFromCart = (id) => {
  try {
    const currentCart = getCartItems();
    const updatedCart = currentCart.filter(item => item.id !== id);
    saveCartItems(updatedCart);
    return updatedCart;
  } catch (error) {
    console.error("Error removing from cart:", error);
    return getCartItems();
  }
};

// 📌 PRODUCT QUANTITY UPDATE KARNA
export const updateQuantity = (id, quantity) => {
  try {
    const currentCart = getCartItems();
    if (quantity <= 0) return removeFromCart(id);

    const updatedCart = currentCart.map(item =>
      item.id === id ? { ...item, quantity } : item
    );
    saveCartItems(updatedCart);
    return updatedCart;
  } catch (error) {
    console.error("Error updating quantity:", error);
    return getCartItems();
  }
};

// 📌 CART CLEAR KARNA
export const clearCart = () => {
  try {
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));
    return [];
  } catch (error) {
    console.error("Error clearing cart:", error);
    return [];
  }
};