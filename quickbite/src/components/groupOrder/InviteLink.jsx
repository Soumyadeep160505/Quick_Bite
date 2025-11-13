import React, { useState } from "react";
import useGroupOrderStore from "../../store/groupOrderStore";

const InviteLink = () => {
  const { inviteLink } = useGroupOrderStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="qb-invite-container">
      <h3>Invite Friends</h3>

      <div className="qb-invite-box">
        <input
          type="text"
          value={inviteLink}
          readOnly
          className="qb-invite-input"
        />

        <button
          onClick={handleCopy}
          className="qb-copy-btn"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};

export default InviteLink;
