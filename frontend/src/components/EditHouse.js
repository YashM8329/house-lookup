import React, { useState } from "react";
import api from "../api/api";
import imageToBase64 from "../utils/imageToBase64";

function EditHouse({ house, onClose, onUpdated }) {
  const [form, setForm] = useState({
    ownerName: house.ownerName,
    contactNumber: house.contactNumber,
    familyMembers: house.familyMembers.join(","),
    latitude: house.latitude,
    longitude: house.longitude,
    extraDetails: house.extraDetails,
    ownerPhoto: house.ownerPhoto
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

    await api.put(`/api/houses/update/${house.houseNumber}`, payload, {
      headers: { "x-admin-password": adminPassword }
    });

    onUpdated();
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">

        <h2>Edit House — {house.houseNumber}</h2>

        <input type="text" value={form.ownerName}
          onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="popup-input" />

        <input type="text" value={form.contactNumber}
          onChange={(e) => setForm({ ...form, contactNumber: e.target.value })} className="popup-input" />

        <input type="text" value={form.familyMembers}
          onChange={(e) => setForm({ ...form, familyMembers: e.target.value })} className="popup-input" />

        <input type="number" value={form.latitude}
          onChange={(e) => setForm({ ...form, latitude: e.target.value })} className="popup-input" />

        <input type="number" value={form.longitude}
          onChange={(e) => setForm({ ...form, longitude: e.target.value })} className="popup-input" />

        <textarea value={form.extraDetails}
          onChange={(e) => setForm({ ...form, extraDetails: e.target.value })} className="popup-input" />

        <label><b>Owner Photo:</b></label>
        <input type="file" onChange={handleFile} />

        <div className="popup-actions">
          <button className="popup-btn" onClick={handleSubmit}>Save</button>
          <button className="popup-btn close" onClick={onClose}>Cancel</button>
        </div>

      </div>
    </div>
  );
}

export default EditHouse;
