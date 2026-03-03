import { useState } from "react";
import { StyleInject } from "./components/ui";
import PortalSelection from "./components/auth/PortalSelection";
import AuthPage from "./components/auth/AuthPage";
import AdminDashboard from "./dashboards/admin";
import DoctorDashboard from "./dashboards/doctor";
import PatientDashboard from "./dashboards/patient";
import PharmacistDashboard from "./dashboards/pharmacist";
import { SEED_USERS } from "./data/sampleData";

export default function App() {
  const [screen, setScreen] = useState("portal");
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(SEED_USERS);

  const handlePortalSelect = role => { setSelectedRole(role); setScreen("auth"); };
  const handleLogin = user => { setCurrentUser(user); setScreen("dashboard"); };
  const handleLogout = () => { setCurrentUser(null); setSelectedRole(null); setScreen("portal"); };

  const renderDashboard = () => {
    switch (currentUser?.role) {
      case "admin":      return <AdminDashboard user={currentUser} onLogout={handleLogout} users={users} setUsers={setUsers} />;
      case "doctor":     return <DoctorDashboard user={currentUser} onLogout={handleLogout} />;
      case "patient":    return <PatientDashboard user={currentUser} onLogout={handleLogout} />;
      case "pharmacist": return <PharmacistDashboard user={currentUser} onLogout={handleLogout} />;
      default:           return null;
    }
  };

  return (
    <>
      <StyleInject />
      {screen === "portal"    && <PortalSelection onSelect={handlePortalSelect} />}
      {screen === "auth"      && <AuthPage role={selectedRole} onLogin={handleLogin} onBack={() => setScreen("portal")} users={users} setUsers={setUsers} />}
      {screen === "dashboard" && renderDashboard()}
    </>
  );
}
