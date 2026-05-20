// App.jsx
import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {

  const [items, setItems] = useState([
    "Belajar React",
    "Mengerjakan Praktikum",
    "Review Materi"
  ]);

  const [newItem, setNewItem] = useState("");

  function addItem() {

    if (newItem === "") {
      return;
    }

    setItems([...items, newItem]);

    setNewItem("");
  }

  function deleteItem(index) {

    const updatedItems = items.filter(
      (_, itemIndex) => itemIndex !== index
    );

    setItems(updatedItems);
  }

  return (

    <div>

      <h1>Daftar Aktivitas Mahasiswa</h1>

      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />

      <button onClick={addItem}>
        Tambah
      </button>

      {items.length === 0 ? (

        <p>Belum ada aktivitas</p>

      ) : (

        <ul>

          {items.map((item, index) => (

            <ActivityItem
              key={index}
              activity={item}
              onDelete={() => deleteItem(index)}
            />

          ))}

        </ul>

      )}

    </div>

  );

}

export default App;