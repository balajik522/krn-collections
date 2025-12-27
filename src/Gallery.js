import React from "react";

export default function Gallery({ mediaList, onClick }) {
  return (
    <div className="gallery">
      {mediaList.map((item) => (
        <div key={item.id}>
          {item.type.startsWith("video") ? (
            <video
              className="thumbnail"
              src={item.data}
              onClick={() => onClick(item)}
            />
          ) : (
            <img
              className="thumbnail"
              src={item.data}
              alt="thumb"
              onClick={() => onClick(item)}
            />
          )}
        </div>
      ))}
    </div>
  );
}
