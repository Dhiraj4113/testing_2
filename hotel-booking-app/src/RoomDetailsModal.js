import React from 'react';

const RoomDetailsModal = ({ show, onClose, room }) => {
  return (
    <div className={`room-details-modal ${show ? 'show' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{room.name}</h2>
        <p>{room.description}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default RoomDetailsModal;