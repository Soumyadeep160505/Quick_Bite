import { create } from "zustand";

const groupOrderStore = create((set) => ({
  hostId: "user1",
  status: "open",
  inviteLink: window.location.origin + "/group-order",
  participants: [
    { id: "user1", name: "You", isHost: true },
  ],

  addParticipant: (id, name) =>
    set((state) => ({
      participants: [...state.participants, { id, name, isHost: false }],
    })),

  removeParticipant: (id) =>
    set((state) => ({
      participants: state.participants.filter((p) => p.id !== id),
    })),

  lockOrder: () =>
    set({
      status: "locked",
    }),

  unlockOrder: () =>
    set({
      status: "open",
    }),

  createGroupOrder: (hostId) =>
    set({
      hostId,
      participants: [{ id: hostId, name: "Host", isHost: true }],
      status: "open",
    }),
}));

export default groupOrderStore;
