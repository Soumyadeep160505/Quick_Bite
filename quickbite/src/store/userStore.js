import { create } from "zustand";

const userStore = create((set) => ({
  user: {
    id: "user1",
    name: "Guest User",
  },

  setUser: (user) => set({ user }),
}));

export default userStore;
