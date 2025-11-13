import { create } from "zustand";

const cartStore = create((set, get) => ({

  // ✅ SAFE: Get ALL items across restaurants
  getItems: () => {
    const restaurants = get().cart.restaurants;
    const list = [];

    Object.values(restaurants).forEach((rest) => {
      rest.items.forEach((i) => list.push(i));
    });

    return list;
  },

  // ✅ Cart drawer state
  isOpen: false,

  cart: {
    restaurants: {},
    grandTotals: {
      itemsTotal: 0,
      feesTotal: 20,
      taxes: 0,
      discount: 0,
      total: 0,
    },
  },

  toggleCart: () => set({ isOpen: !get().isOpen }),

  clearCart: () =>
    set({
      cart: {
        restaurants: {},
        grandTotals: {
          itemsTotal: 0,
          feesTotal: 20,
          taxes: 0,
          discount: 0,
          total: 0,
        },
      },
    }),

  addItem: (restaurantId, item, restaurantObj) => {
    const state = get();
    const cart = { ...state.cart };

    if (!cart.restaurants[restaurantId]) {
      cart.restaurants[restaurantId] = {
        id: restaurantId,
        name: restaurantObj.name,
        items: [],
      };
    }

    const restBlock = cart.restaurants[restaurantId];
    const existing = restBlock.items.find((i) => i.id === item.id);

    if (existing) {
      existing.qty++;
      existing.linePrice = existing.qty * existing.price;
    } else {
      restBlock.items.push({
        ...item,
        qty: 1,
        linePrice: item.price,
      });
    }

    cart.grandTotals = calculateTotals(cart);
    set({ cart });
  },

  updateQuantity: (restaurantId, item, newQty) => {
    const state = get();
    const cart = { ...state.cart };
    const restBlock = cart.restaurants[restaurantId];
    if (!restBlock) return;

    if (newQty <= 0) {
      restBlock.items = restBlock.items.filter((i) => i.id !== item.id);
    } else {
      const target = restBlock.items.find((i) => i.id === item.id);
      if (target) {
        target.qty = newQty;
        target.linePrice = newQty * target.price;
      }
    }

    if (restBlock.items.length === 0) delete cart.restaurants[restaurantId];
    cart.grandTotals = calculateTotals(cart);

    set({ cart });
  },

  removeItem: (restaurantId, item) => {
    const state = get();
    const cart = { ...state.cart };
    const restBlock = cart.restaurants[restaurantId];
    if (!restBlock) return;

    restBlock.items = restBlock.items.filter((i) => i.id !== item.id);

    if (restBlock.items.length === 0) delete cart.restaurants[restaurantId];
    cart.grandTotals = calculateTotals(cart);

    set({ cart });
  },

}));

// ✅ Calculate totals
function calculateTotals(cart) {
  let itemsTotal = 0;

  Object.values(cart.restaurants).forEach((rest) => {
    rest.items.forEach((i) => {
      itemsTotal += i.linePrice;
    });
  });

  const feesTotal = 20;
  const taxes = Math.round(itemsTotal * 0.05);

  return {
    itemsTotal,
    feesTotal,
    taxes,
    discount: 0,
    total: itemsTotal + feesTotal + taxes,
  };
}

export default cartStore;
