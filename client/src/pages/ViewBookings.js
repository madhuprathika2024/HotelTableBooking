import { useEffect, useState } from "react";

function ViewBookings() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/view")
      .then(res => res.json())
      .then(result => {
        console.log(result);
        setData(result);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2>All Bookings</h2>

      {data.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        data.map((item, index) => (
          <p key={index}>
            Name: {item.name} | People: {item.people} | TableNo: {item.table || item.tableNo || "N/A"}
          </p>
        ))
      )}
    </div>
  );
}

export default ViewBookings;