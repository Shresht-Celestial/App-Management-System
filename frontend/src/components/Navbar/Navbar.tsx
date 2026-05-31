import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaChevronDown } from "react-icons/fa";
import "./Navbar.css";
import { AuthContext } from "../../context/AuthContext";

function Navbar() {
  const [isClicked, setIsClicked] = useState(false);

  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AuthContext not available");
  }

  const { user, setUser } = auth;

  const navigate = useNavigate();

  function handleLogout() {
    // localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  }

  // const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  return (
    <div className="navbar-container">
      <div className="navbar-search-div">
        {/* <input type="text" placeholder="Search projects, tasks..." /> */}
      </div>

      <div className="navbar-right-section">
        <div className="notification-div">
          <FaBell className="notification-icon" />
        </div>

        <div className="navbar-profile-div">
          <div className="navbar-profile-pic">
            <span>{user?.name.charAt(0).toUpperCase()}</span>
          </div>
          <h3>{user?.name}</h3>
        </div>
        <div className="icon">
          <FaChevronDown
            className="dropdown-icon"
            onClick={() => setIsClicked(!isClicked)}
          />

          {isClicked && (
            <div className="dropdown-menu">
              <p>Profile</p>
              <p onClick={handleLogout}>Logout</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
