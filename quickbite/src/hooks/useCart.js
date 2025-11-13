import useCartStore from "../store/cartStore";

export default function useCart() {
  const {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    isOpen,
  } = useCartStore();

  return {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    isOpen,
  };
}
