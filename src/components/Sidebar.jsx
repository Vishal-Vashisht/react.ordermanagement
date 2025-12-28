import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "../styles//sidebar.css";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Order Manager</div>

      <nav className="sidebar-nav">
        <NavLink to="/add" className="sidebar-link">Add Order</NavLink>
        <NavLink to="/orders" className="sidebar-link">View Orders</NavLink>
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}
