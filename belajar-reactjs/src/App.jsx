import { useState } from "react";

function App() {

    // const [count, setCount] = useState(0);
    // const [name, setName] = useState("");
    // return (
    //     <div>
    //         <p>Nilai count: {count}</p>
    //         <button onClick={() => setCount(count + 1)}>Tambah</button>
    //         <input
    //             type="text"
    //             value={name}
    //             onChange={(e) => setName(e.target.value)}
    //         />
    //         <p>Nama: {name}</p>
    //     </div>
   // );
    const [items, setItems] = useState([
        "Belajar React",
        "Mengerjakan Praktikum",
        "Review Materi",
    ]);

    const [showList, setShowList] = useState(true);

    return (

        <div>

            <h3>Daftar Aktivitas</h3>

            {showList && (

                <ul>

                    {items.map((item, index) => (

                        <li key={index}>{item}</li>

                    ))}

                </ul>

            )}

            {items.length === 0 ? (

                <p>Data tidak tersedia</p>

            ) : (

                <p>Jumlah aktivitas: {items.length}</p>

            )}

            <button onClick={() => setShowList(!showList)}>

                {showList ? "Sembunyikan" : "Tampilkan"}

            </button>

        </div>

    );

}

export default App;