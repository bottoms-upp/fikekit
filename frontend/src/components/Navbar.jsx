import { data, Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import logo from "../assets/filekit-logo.png";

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
    <nav className="bg-white text-white px-8 py-4 flex items-center justify-between shadow-md">
      <Link to="/">
        <img src={logo} alt="FileKit home" className="h-12 w-auto" />
      </Link>
      {/* <Link to="/" className="text-2xl font-bold text-yellow-400">
        FileKit
      </Link> */}
      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" className="text-black hover:text-yellow-400">
              Dashboard
            </Link>
          </>
        ) : (
          <></>
        )}
        <Link to="/" className="text-black hover:text-yellow-400">
          Home
        </Link>

        <Link to="/tools" className="text-black hover:text-yellow-400">
          Tools
        </Link>

        <Link to="/about" className="text-black hover:text-yellow-400">
          About
        </Link>

        {isAuthenticated ? (
          <>
            <div className="flex items-center gap-4">
              <button className="bg-white text-gray-900 px-5 py-2 rounded-full flex items-center gap-2 font-bold shadow-md hover:bg-green-300">
                Hi, {data.name}
              </button>

              <button
                onClick={logout}
                className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-full font-semibold shadow-md hover:bg-yellow-300"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-gray-100 text-gray-900 px-5 py-2 rounded-full font-semibold shadow-md hover:bg-gray-300"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-yellow-300 text-gray-900 px-5 py-2 rounded-full font-semibold shadow-md hover:bg-yellow-400"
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
