import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{
        marginLeft: "220px", // Account for fixed sidebar width
        padding: "24px",
        flex: 1,
        minHeight: "100vh",
        backgroundColor: "#f9fafb"
      }}>
        <Outlet />
      </main>
    </div>
  );
}
