import { create } from "zustand";

const uiStore = create((set) => ({
  loading: false,
  setLoading: (val) => set({ loading: val }),

  modalOpen: false,
  openModal: () => set({ modalOpen: true }),
  closeModal: () => set({ modalOpen: false }),
}));

export default uiStore;
