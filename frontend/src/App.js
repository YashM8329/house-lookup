import React, { useState } from "react";
import SearchBox from "./components/SearchBox";
import HouseDetails from "./components/HouseDetails";
import AdminLoginPopup from "./components/AdminLoginPopup";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);

  return (
    <div className="app-container">

      {/* Top Title */}
      <h1 className="title">Shreeji Pravesh — House Lookup</h1>

      {/* Admin Button */}
      {!adminMode && (
        <button className="admin-btn" onClick={() => setShowLogin(true)}>
          Login as Admin
        </button>
      )}

      {/* Show Admin Login Popup */}
      {showLogin && (
        <AdminLoginPopup
          onClose={() => setShowLogin(false)}
          onSuccess={() => {
            setAdminMode(true);
            setShowLogin(false);
          }}
        />
      )}

      {/* Admin Dashboard */}
      {adminMode ? (
        <AdminDashboard />
      ) : (
        <>
          <SearchBox setSelectedHouse={setSelectedHouse} />
          <HouseDetails data={selectedHouse} />
        </>
      )}
    </div>
  );
}

export default App;
