export default function formatPrice(price) {
  if (!price) return "₹0";
  return `₹${Number(price).toFixed(2)}`;
}
