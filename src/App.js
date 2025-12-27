import React, { useState, useEffect } from "react";
import Gallery from "./Gallery";
import Modal from "./Modal";
import "./styles.css";

function App() {
  const [mediaList, setMediaList] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("krnMediaList");
    if (stored) setMediaList(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("krnMediaList", JSON.stringify(mediaList));
  }, [mediaList]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const nextId =
        mediaList.length === 0
          ? "0001"
          : String(parseInt(mediaList[mediaList.length - 1].id) + 1).padStart(
              4,
              "0"
            );

      setMediaList([
        ...mediaList,
        { id: nextId, data: reader.result, type: file.type },
      ]);
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = (id) => {
    setMediaList(mediaList.filter((x) => x.id !== id));
  };

  return (
    <div>
      <header>
        <h1>KRN Flowers Gallery</h1>
        <p>Contact no: 9003310591</p>
      </header>

      <div style={{ padding: "18px" }}>
        <input type="file" onChange={handleUpload} />
      </div>

      <Gallery mediaList={mediaList} onClick={setSelected} />

      <Modal item={selected} onClose={() => setSelected(null)} />

      <div style={{ padding: "18px" }}>
        {mediaList.map((item) => (
          <button key={item.id} onClick={() => handleDelete(item.id)}>
            Delete {item.id}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
