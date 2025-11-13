import React from "react";

const ParticipantList = ({ participants }) => {
  return (
    <div className="qb-participant-list">
      <h3>Participants</h3>

      {participants.length === 0 ? (
        <p>No participants yet.</p>
      ) : (
        <ul>
          {participants.map((p) => (
            <li key={p.id} className="qb-participant-item">
              <div className="qb-participant-avatar">
                {p.name[0].toUpperCase()}
              </div>
              <div className="qb-participant-info">
                <span className="qb-participant-name">{p.name}</span>
                {p.isHost && <span className="qb-host-tag">Host</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ParticipantList;
