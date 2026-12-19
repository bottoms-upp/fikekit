import { Routes, Route } from "react-router-dom";
import { Home, Login, Register } from "./pages";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <div>Dashboard - Authenticated User</div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
