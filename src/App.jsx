import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import ProtectedLayout from "./layouts/ProtectedLayout";

import Login from "./pages/Login";
import AddOrder from "./pages/AddOrder";
import Order from "./pages/OrderPage";
import ViewOrders from "./pages/ViewOrders";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            element={
              <ProtectedRoute>
                <ProtectedLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/add" element={<Order />} />
            <Route path="/orders" element={<ViewOrders />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
