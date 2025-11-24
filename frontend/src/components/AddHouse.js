import React, { useState } from "react";
import api from "../api/api";
import imageToBase64 from "../utils/imageToBase64";

function AddHouse({ onClose, onAdded }) {
  const [form, setForm] = useState({
    houseNumber: "",
    ownerName: "",
    contactNumber: "",
    familyMembers: "",
    latitude: "",
    longitude: "",
    extraDetails: "",
    ownerPhoto: ""
  });

  const adminPassword = "Admin";

  const handleFile = async (e) => {
    const base64 = await imageToBase64(e.target.files[0]);
    setForm({ ...form, ownerPhoto: base64 });
  };

  const handleSubmit = async () => {
    const payload = {
      ...form,
      familyMembers: form.familyMembers.split(",")
    };

    await api.post("/api/houses/add", payload, {
      headers: { "x-admin-password": adminPassword }
    });

    onAdded();
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">

        <h2>Add New House</h2>

        <input type="number" placeholder="House Number"
          onChange={(e) => setForm({ ...form, houseNumber: e.target.value })} className="popup-input" />

        <input type="text" placeholder="Owner Name"
          onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="popup-input" />

        <input type="text" placeholder="Contact Number"
          onChange={(e) => setForm({ ...form, contactNumber: e.target.value })} className="popup-input" />

        <input type="text" placeholder="Family Members (comma separated)"
          onChange={(e) => setForm({ ...form, familyMembers: e.target.value })} className="popup-input" />

        <input type="number" placeholder="Latitude"
          onChange={(e) => setForm({ ...form, latitude: e.target.value })} className="popup-input" />

        <input type="number" placeholder="Longitude"
          onChange={(e) => setForm({ ...form, longitude: e.target.value })} className="popup-input" />

        <textarea placeholder="Extra Details"
          onChange={(e) => setForm({ ...form, extraDetails: e.target.value })} className="popup-input" />

        <label><b>Owner Photo:</b></label>
        <input type="file" onChange={handleFile} />

        <div className="popup-actions">
          <button className="popup-btn" onClick={handleSubmit}>Add</button>
          <button className="popup-btn close" onClick={onClose}>Cancel</button>
        </div>

      </div>
    </div>
  );
}

export default AddHouse;
