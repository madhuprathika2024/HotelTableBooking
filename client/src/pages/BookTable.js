import { useEffect, useState } from "react";

function BookTable() {
  const [name, setName] = useState("");
  const [people, setPeople] = useState("");
  const [table, setTable] = useState("");
  const [bookedTables, setBookedTables] = useState([]);

  const tables = [1,2,3,4,5,6,7,8,9,10];

 
  useEffect(() => {
    fetch("http://localhost:5000/view")
      .then(res => res.json())
      .then(data => {
        const booked = data.map(item => item.table);
        setBookedTables(booked);
      })
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !people || !table) {
      alert("All fields required");
      return;
    }

    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, people, table })
    });

    alert("Booking added");
    window.location.reload(); 
  };

  return (
    <div className="container">
      <h2>Book Table</h2>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input placeholder="People" onChange={(e)=>setPeople(e.target.value)} />

      <h3>Select Table</h3>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {tables.map(t => {
          const isBooked = bookedTables.includes(t);

          return (
            <button
              key={t}
              type="button"
              disabled={isBooked}
              onClick={() => setTable(t)}
              style={{
                padding: "10px",
                width: "80px",
                background: isBooked
                  ? "red"
                  : table === t
                  ? "blue"
                  : "green",
                color: "white",
                border: 2,
                cursor: isBooked ? "not-allowed" : "pointer"
              }}
            >
              Table {t}
            </button>
          );
        })}
      </div>

      <p>Selected Table: {table || "None"}</p>

      <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
        Book
      </button>
    </div>
  );
}

export default BookTable;