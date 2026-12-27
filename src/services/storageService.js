import { INITIAL_PRODUCTS } from '../data/products';
import { INITIAL_USERS } from '../data/users';
import { INITIAL_ORDERS } from '../data/orders';

export const STORAGE_KEYS = {
  PRODUCTS: 'jacart_products',
  CART: 'jacart_cart',
  ORDERS: 'jacart_orders',
  USER: 'jacart_user',
  USERS: 'jacart_users',
  INVENTORY: 'jacart_inventory',
  SESSION: 'jacart_session',
};

function safeRead(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed to write ${key} to LocalStorage:`, err);
  }
}

function buildInventorySnapshot(products) {
  return products.map((p) => ({
    productId: p.id,
    sku: p.sku,
    stock: p.stock,
    lowStockThreshold: p.lowStockThreshold ?? 5,
    updatedAt: new Date().toISOString(),
  }));
}

export function initializeDemoData() {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    safeWrite(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.INVENTORY)) {
    const products = safeRead(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    safeWrite(STORAGE_KEYS.INVENTORY, buildInventorySnapshot(products));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    safeWrite(STORAGE_KEYS.USERS, INITIAL_USERS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    safeWrite(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CART)) {
    safeWrite(STORAGE_KEYS.CART, []);
  }
}

export function resetDemoData() {
  safeWrite(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  safeWrite(STORAGE_KEYS.INVENTORY, buildInventorySnapshot(INITIAL_PRODUCTS));
  safeWrite(STORAGE_KEYS.USERS, INITIAL_USERS);
  safeWrite(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  safeWrite(STORAGE_KEYS.CART, []);
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

export const storageService = {
  initializeDemoData,
  resetDemoData,

  getProducts: () => {
    const stored = safeRead(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    return stored.map((p) => {
      if (p.image) return p;
      const fallback = INITIAL_PRODUCTS.find((init) => init.id === p.id);
      return fallback?.image ? { ...p, image: fallback.image } : p;
    });
  },
  saveProducts: (products) => {
    safeWrite(STORAGE_KEYS.PRODUCTS, products);
    safeWrite(STORAGE_KEYS.INVENTORY, buildInventorySnapshot(products));
  },

  getInventory: () => safeRead(STORAGE_KEYS.INVENTORY, []),

  getCart: () => safeRead(STORAGE_KEYS.CART, []),
  saveCart: (cart) => safeWrite(STORAGE_KEYS.CART, cart),

  getOrders: () => safeRead(STORAGE_KEYS.ORDERS, INITIAL_ORDERS),
  saveOrders: (orders) => safeWrite(STORAGE_KEYS.ORDERS, orders),

  getUsers: () => {
    const stored = safeRead(STORAGE_KEYS.USERS, INITIAL_USERS);
    const missing = INITIAL_USERS.filter(
      (init) => !stored.some((u) => u.email.toLowerCase() === init.email.toLowerCase())
    );
    return missing.length > 0 ? [...stored, ...missing] : stored;
  },
  saveUsers: (users) => safeWrite(STORAGE_KEYS.USERS, users),

  getCurrentUser: () => safeRead(STORAGE_KEYS.USER, null),
  saveCurrentUser: (user) => {
    if (user) {
      safeWrite(STORAGE_KEYS.USER, user);
      safeWrite(STORAGE_KEYS.SESSION, {
        userId: user.id,
        role: user.role,
        loggedInAt: new Date().toISOString(),
        simulated: true,
      });
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  },

  getSession: () => safeRead(STORAGE_KEYS.SESSION, null),
};
