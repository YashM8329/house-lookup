import React, { useState } from "react";
import api from "../api/api";

function AdminLoginPopup({ onClose, onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      // Simple password check by requesting protected admin route
      await api.get("/api/houses/all", {
        headers: {
          "x-admin-password": password
        }
      });

      if (password === "Admin") {
        setError("");
        onSuccess(); // unlock Admin Mode
      } else {
        setError("Incorrect password");
      }
    } catch (err) {
      setError("Incorrect password");
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h2>Admin Login</h2>

        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="popup-input"
        />

        {error && <p className="error-text">{error}</p>}

        <div className="popup-actions">
          <button className="popup-btn" onClick={handleLogin}>
            Login
          </button>
          <button className="popup-btn close" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPopup;
