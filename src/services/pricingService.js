/**
 * Academic Demonstration Pricing Rules for JACART Prototype.
 * Designed to be easily replaced by Spring Boot / server-side pricing APIs in production.
 */
export const PRICING_RULES = {
  DISCOUNT_THRESHOLD: 2000, // 10% simulated academic discount on orders >= ₹2,000
  DISCOUNT_RATE: 0.1,
  TAX_RATE: 0.05, // 5% simulated GST for academic demonstration
  FREE_DELIVERY_THRESHOLD: 999, // Free delivery at or above ₹999
  STANDARD_DELIVERY_FEE: 49,
};

export function formatINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function calculateOrderPricing(cartItems) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const discount =
    subtotal >= PRICING_RULES.DISCOUNT_THRESHOLD
      ? Math.round(subtotal * PRICING_RULES.DISCOUNT_RATE)
      : 0;

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = Math.round(taxableAmount * PRICING_RULES.TAX_RATE);

  const deliveryCharge =
    subtotal === 0 || subtotal >= PRICING_RULES.FREE_DELIVERY_THRESHOLD
      ? 0
      : PRICING_RULES.STANDARD_DELIVERY_FEE;

  const total = taxableAmount + tax + deliveryCharge;

  return {
    subtotal,
    discount,
    tax,
    deliveryCharge,
    total,
  };
}
