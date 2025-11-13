export default function calculateTotals(restaurantsCart) {
  let itemsTotal = 0;

  Object.values(restaurantsCart).forEach((rest) => {
    rest.items.forEach((i) => {
      itemsTotal += i.linePrice;
    });
  });

  const deliveryFees = 20;
  const taxes = Math.round(itemsTotal * 0.05);

  return {
    itemsTotal,
    feesTotal: deliveryFees,
    taxes,
    discount: 0,
    total: itemsTotal + deliveryFees + taxes,
  };
}
