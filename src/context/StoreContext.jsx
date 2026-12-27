import { createContext, useContext, useState } from 'react';
import { storageService } from '../services/storageService';
import { createSimulatedOrder, cancelSimulatedOrder } from '../services/orderService';
import toast from 'react-hot-toast';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    storageService.initializeDemoData();
    return storageService.getProducts();
  });

  const [orders, setOrders] = useState(() => {
    storageService.initializeDemoData();
    return storageService.getOrders();
  });

  const [users, setUsers] = useState(() => {
    storageService.initializeDemoData();
    return storageService.getUsers();
  });

  const persistProducts = (nextProducts) => {
    setProducts(nextProducts);
    storageService.saveProducts(nextProducts);
  };

  const persistOrders = (nextOrders) => {
    setOrders(nextOrders);
    storageService.saveOrders(nextOrders);
  };

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `prod-${Date.now()}`,
      sku: productData.sku || `JAC-${Date.now().toString().slice(-4)}`,
      price: Number(productData.price),
      originalPrice: productData.originalPrice ? Number(productData.originalPrice) : Number(productData.price),
      stock: Number(productData.stock),
      lowStockThreshold: Number(productData.lowStockThreshold || 5),
      rating: 4.7,
      reviewsCount: 1,
      specs: productData.specs || ['Standard Edition'],
      accentBg: productData.accentBg || '#F5F5F7',
      icon: productData.icon || 'Package',
    };
    const next = [newProduct, ...products];
    persistProducts(next);
    toast.success(`Added "${newProduct.name}" to inventory`);
    return newProduct;
  };

  const updateProduct = (productId, updates) => {
    const next = products.map((p) =>
      p.id === productId
        ? {
            ...p,
            ...updates,
            price: updates.price !== undefined ? Number(updates.price) : p.price,
            originalPrice:
              updates.originalPrice !== undefined ? Number(updates.originalPrice) : p.originalPrice,
            stock: updates.stock !== undefined ? Math.max(0, Number(updates.stock)) : p.stock,
          }
        : p
    );
    persistProducts(next);
    toast.success('Product updated');
  };

  const deleteProduct = (productId) => {
    const target = products.find((p) => p.id === productId);
    const next = products.filter((p) => p.id !== productId);
    persistProducts(next);
    toast.success(target ? `Deleted "${target.name}"` : 'Product deleted');
  };

  const placeOrder = ({ cartItems, customerInfo, paymentMethod, userId }) => {
    const result = createSimulatedOrder({
      cartItems,
      products,
      customerInfo,
      paymentMethod,
      userId,
    });

    if (result.error) {
      toast.error(result.error);
      return { success: false, error: result.error };
    }

    persistProducts(result.updatedProducts);
    const nextOrders = [result.order, ...orders];
    persistOrders(nextOrders);
    return { success: true, order: result.order };
  };

  const cancelOrder = (orderId) => {
    const result = cancelSimulatedOrder({ orderId, orders, products });
    if (result.error) {
      toast.error(result.error);
      return { success: false, error: result.error };
    }
    persistProducts(result.updatedProducts);
    persistOrders(result.updatedOrders);
    toast.success(`Order ${orderId} cancelled & local stock restored`);
    return { success: true };
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    if (nextStatus === 'Cancelled' && target.status !== 'Cancelled') {
      cancelOrder(orderId);
      return;
    }

    const nextOrders = orders.map((o) =>
      o.id === orderId
        ? {
            ...o,
            status: nextStatus,
            paymentStatus:
              nextStatus === 'Delivered' && o.paymentStatus.includes('COD')
                ? 'Paid on Delivery (Simulated)'
                : o.paymentStatus,
          }
        : o
    );
    persistOrders(nextOrders);
    toast.success(`Order ${orderId} marked as ${nextStatus}`);
  };

  const resetAllDemoData = () => {
    storageService.resetDemoData();
    setProducts(storageService.getProducts());
    setOrders(storageService.getOrders());
    setUsers(storageService.getUsers());
    toast.success('Demo data reset to initial state');
  };

  const refreshUsers = () => {
    setUsers(storageService.getUsers());
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        users,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        resetAllDemoData,
        refreshUsers,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
