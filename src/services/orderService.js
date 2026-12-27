import { calculateOrderPricing } from './pricingService';

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const CANCELLABLE_STATUSES = ['Pending', 'Confirmed', 'Processing'];

export function generateDemoOrderId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-2026-${rand}`;
}

/**
 * Validates stock, deducts local inventory, and constructs a new simulated order.
 */
export function createSimulatedOrder({
  cartItems,
  products,
  customerInfo,
  paymentMethod,
  userId,
}) {
  if (!cartItems || cartItems.length === 0) {
    return { error: 'Your shopping bag is empty.' };
  }

  // 1. Validate local stock availability for every item
  for (const item of cartItems) {
    const product = products.find((p) => p.id === item.id);
    if (!product) {
      return { error: `${item.name} is no longer available.` };
    }
    if (product.stock < item.quantity) {
      return {
        error: `Insufficient simulated stock for ${product.name}. Only ${product.stock} left.`,
      };
    }
  }

  // 2. Deduct local stock
  const updatedProducts = products.map((product) => {
    const cartItem = cartItems.find((item) => item.id === product.id);
    if (!cartItem) return product;
    return {
      ...product,
      stock: Math.max(0, product.stock - cartItem.quantity),
    };
  });

  // 3. Calculate pricing breakdown
  const pricing = calculateOrderPricing(cartItems);

  const isCOD = paymentMethod.toLowerCase().includes('cash on delivery');

  const newOrder = {
    id: generateDemoOrderId(),
    userId: userId || 'guest-demo',
    customerName: customerInfo.name,
    customerEmail: customerInfo.email,
    customerPhone: customerInfo.phone,
    deliveryAddress: customerInfo.address,
    createdAt: new Date().toISOString(),
    items: cartItems.map((item) => ({
      productId: item.id,
      sku: item.sku,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    pricing,
    paymentMethod: `${paymentMethod} (Simulated)`,
    paymentStatus: isCOD ? 'COD Pending (Simulated)' : 'Paid (Simulated)',
    status: 'Confirmed',
    stockRestored: false,
  };

  return { order: newOrder, updatedProducts };
}

/**
 * Cancels an eligible order and restores local stock once (preventing duplicate restoration).
 */
export function cancelSimulatedOrder({ orderId, orders, products }) {
  const target = orders.find((o) => o.id === orderId);
  if (!target) {
    return { error: 'Order not found.' };
  }
  if (!CANCELLABLE_STATUSES.includes(target.status)) {
    return { error: `Orders in "${target.status}" status cannot be cancelled.` };
  }

  let updatedProducts = products;
  if (!target.stockRestored) {
    updatedProducts = products.map((product) => {
      const orderedItem = target.items.find((i) => i.productId === product.id);
      if (!orderedItem) return product;
      return {
        ...product,
        stock: product.stock + orderedItem.quantity,
      };
    });
  }

  const updatedOrders = orders.map((o) =>
    o.id === orderId
      ? {
          ...o,
          status: 'Cancelled',
          paymentStatus: o.paymentStatus.includes('Paid')
            ? 'Refunded (Simulated)'
            : 'Cancelled (Simulated)',
          stockRestored: true,
        }
      : o
  );

  return { updatedOrders, updatedProducts };
}
