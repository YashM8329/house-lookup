import React, { useEffect, useState } from "react";
import api from "../api/api";
import AddHouse from "./AddHouse";
import EditHouse from "./EditHouse";

function AdminDashboard() {
  const [houses, setHouses] = useState([]);
  const [adminPassword] = useState("Admin");

  const [showAdd, setShowAdd] = useState(false);
  const [editHouse, setEditHouse] = useState(null);

  // Fetch all houses
  const loadData = async () => {
    const res = await api.get("/api/houses/all", {
      headers: { "x-admin-password": adminPassword }
    });
    setHouses(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Delete house
  const deleteHouse = async (number) => {
    if (!window.confirm("Are you sure you want to delete this house?")) return;

    await api.delete(`/api/houses/delete/${number}`, {
      headers: { "x-admin-password": adminPassword }
    });

    loadData(); // reload
  };

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>

      <button className="add-btn" onClick={() => setShowAdd(true)}>
        + Add New House
      </button>

      {showAdd && (
        <AddHouse
          onClose={() => setShowAdd(false)}
          onAdded={loadData}
        />
      )}

      {editHouse && (
        <EditHouse
          house={editHouse}
          onClose={() => setEditHouse(null)}
          onUpdated={loadData}
        />
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th>House No.</th>
            <th>Owner Name</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {houses.map((h) => (
            <tr key={h.houseNumber}>
              <td>{h.houseNumber}</td>
              <td>{h.ownerName}</td>
              <td>{h.contactNumber}</td>
              <td>
                <button className="edit-btn" onClick={() => setEditHouse(h)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteHouse(h.houseNumber)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default AdminDashboard;
