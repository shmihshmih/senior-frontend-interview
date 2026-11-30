function calculateTotal(items, discountPercent = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  const scaledTotal = subtotal * (100 - discountPercent);
  return Math.round(scaledTotal / 100);
}

module.exports = { calculateTotal };
