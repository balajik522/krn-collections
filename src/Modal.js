import React from "react";

export default function Modal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modalContent" onClick={(e) => e.stopPropagation()}>
        {item.type.startsWith("video") ? (
          <video controls src={item.data} />
        ) : (
          <img src={item.data} alt="Full" />
        )}
      </div>
      <button className="closeBtn" onClick={onClose}>×</button>
    </div>
  );
}
