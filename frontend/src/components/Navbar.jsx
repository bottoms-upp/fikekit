import { data, Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

function Navbar() {
  const { isAuthenticated, logout } = useAuth(); // ye context se aa raha hai
  const navigate = useNavigate();
  const [data, setData] = useState({});

  // naam chahiye isiliye api call karenge
  const testAuth = async () => {
    const response = await api("/api/auth/me");
    const d = await response.json();
    setData(d);
    console.log(d);
  };
  // after render khud call hoga isiliye
  useEffect(() => {
    if (isAuthenticated) {
      testAuth();
    }
  }, [isAuthenticated]);

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-yellow-400">
        FileKit
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <Link to="/" className="hover:text-yellow-400">
          Home
        </Link>

        <Link to="/tools" className="hover:text-yellow-400">
          Tools
        </Link>

        <Link to="/about" className="hover:text-yellow-400">
          About
        </Link>

        {isAuthenticated ? (
          <>
            <div className="flex items-center gap-4">
              <button>{data.name}</button>

              <button
                onClick={logout}
                className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div>
            <button
              onClick={() => navigate("/login")}
              className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
            >
              Register
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
