import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { storageService } from '../services/storageService';
import { calculateOrderPricing } from '../services/pricingService';
import { useStore } from './StoreContext';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { products } = useStore();
  const [cartItems, setCartItems] = useState(() => {
    storageService.initializeDemoData();
    return storageService.getCart();
  });

  useEffect(() => {
    storageService.saveCart(cartItems);
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    const liveProduct = products.find((p) => p.id === product.id) || product;
    if (liveProduct.stock <= 0) {
      toast.error(`${liveProduct.name} is currently out of stock.`);
      return false;
    }

    const existing = cartItems.find((item) => item.id === liveProduct.id);
    const currentQty = existing ? existing.quantity : 0;
    const desiredQty = currentQty + quantity;

    if (desiredQty > liveProduct.stock) {
      toast.error(`Only ${liveProduct.stock} units available in simulated stock.`);
      return false;
    }

    if (existing) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === liveProduct.id ? { ...item, quantity: desiredQty } : item
        )
      );
    } else {
      setCartItems((prev) => [
        ...prev,
        {
          id: liveProduct.id,
          sku: liveProduct.sku,
          name: liveProduct.name,
          category: liveProduct.category,
          price: liveProduct.price,
          image: liveProduct.image,
          icon: liveProduct.icon,
          accentBg: liveProduct.accentBg,
          quantity,
        },
      ]);
    }
    toast.success(`Added ${liveProduct.name} to bag`);
    return true;
  };

  const updateQuantity = (productId, nextQty) => {
    const liveProduct = products.find((p) => p.id === productId);
    const maxStock = liveProduct ? liveProduct.stock : 99;

    if (nextQty <= 0) {
      removeFromCart(productId);
      return;
    }
    if (nextQty > maxStock) {
      toast.error(`Maximum available stock is ${maxStock}`);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQty } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    toast.success('Removed item from bag');
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const pricing = useMemo(() => calculateOrderPricing(cartItems), [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        itemCount,
        pricing,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
