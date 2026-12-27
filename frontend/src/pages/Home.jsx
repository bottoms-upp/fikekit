import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
    <div>
      {isAuthenticated ? (
        <>
          <Navbar/>
          <p>Logged In</p>
          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <Navbar/>
        
      )}
    </div>

    <div>
      it is homepage data over here
    </div>
    </>
  );
}

export default Home;