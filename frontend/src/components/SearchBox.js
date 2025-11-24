import React, { useState } from "react";
import api from "../api/api";

function SearchBox({ setSelectedHouse }) {
  const [houseNumber, setHouseNumber] = useState("");
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!houseNumber) {
      setError("Please enter a house number");
      return;
    }

    try {
      const res = await api.get(`/api/houses?number=${houseNumber}`);
      setSelectedHouse(res.data);
      setError("");
    } catch (err) {
      setSelectedHouse(null);
      setError("No house found");
    }
  };

  return (
    <div className="search-container">
      <input
        type="number"
        placeholder="Enter House Number"
        value={houseNumber}
        onChange={(e) => setHouseNumber(e.target.value)}
        className="search-input"
      />

      <button className="search-btn" onClick={handleSearch}>
        Search
      </button>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default SearchBox;
