import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();


  return (
    <>
    <Navbar />
    <div>
      it is homepage data over here
    </div>
    </>
  );
}

export default Home;