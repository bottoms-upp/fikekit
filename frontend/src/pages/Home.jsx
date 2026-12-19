import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Logged In</p>
          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <p>Not Logged In</p>
      )}
    </div>
  );
}

export default Home;