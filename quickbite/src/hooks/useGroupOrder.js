import useGroupOrderStore from "../store/groupOrderStore";

export default function useGroupOrder() {
  const {
    participants,
    hostId,
    status,
    inviteLink,
    addParticipant,
    removeParticipant,
    lockOrder,
    unlockOrder,
    createGroupOrder,
  } = useGroupOrderStore();

  return {
    participants,
    hostId,
    status,
    inviteLink,
    addParticipant,
    removeParticipant,
    lockOrder,
    unlockOrder,
    createGroupOrder,
  };
}
