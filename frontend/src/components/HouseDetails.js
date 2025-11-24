import React from "react";

function HouseDetails({ data }) {
  if (!data) return null;

  const googleMapsUrl = `https://www.google.com/maps?q=${data.latitude},${data.longitude}`;

  return (
    <div className="details-container">
      <h2>House Details</h2>

      <img
        src={`data:image/png;base64,${data.ownerPhoto}`}
        alt="Owner"
        className="owner-photo"
      />

      <p><strong>Owner Name:</strong> {data.ownerName}</p>
      <p><strong>Contact Number:</strong> {data.contactNumber}</p>

      <p><strong>Family Members:</strong></p>
      <ul>
        {data.familyMembers.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>

      <button
        className="maps-btn"
        onClick={() => window.open(googleMapsUrl, "_blank")}
      >
        View on Google Maps
      </button>
    </div>
  );
}

export default HouseDetails;
