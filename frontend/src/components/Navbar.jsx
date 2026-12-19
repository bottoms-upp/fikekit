import { Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";

const testAuth = async () => {
  const response = await api("/api/auth/me");
  const data = await response.text();

  console.log(data);
};
function Navbar() {
  const navigate = useNavigate();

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
        <button
          onClick={testAuth}
          className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
        >
          test
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
