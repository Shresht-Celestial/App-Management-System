import { Link } from "react-router-dom";

import { FaLayerGroup, FaHome, FaFolder } from "react-icons/fa";

import "./Sidebar.css"
// import type { Users } from "../../Types";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

function Sidebar() {
  // const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  // const currentUser = async () => {
  //   const users : Users[] = await fetch('http://localhost:3000/users')
  //     .then((response) => response.json())
  //     .then((data) => data)

  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AuthContext not found");
  }

  const { user } = auth;

  console.log(user);

  // return users.find((user) => {
  //   return user.userId === userId
  // })

  return (
    <div className="sidebar-container">
      <div className="sidebar-top-section">
        <div className="logo-container">
          <FaLayerGroup className="logo-icon" />

          <h1>FlowBoard</h1>
        </div>

        <div className="sidebar-links">
          <Link className="sidebar-link sidebar-link-selected" to="/dashboardLayout">
            <FaHome className="sidebar-link-icon" />

            <span>Dashboard</span>
          </Link>

          <Link className="sidebar-link sidebar-link-selected" to="/dashboardLayout/projects">
            <FaFolder className="sidebar-link-icon" />

            <span>Projects</span>
          </Link>
        </div>
      </div>

      <div className="sidebar-bottom-section">
        <div className="profile-pic-div">
          <span>{user?.name?.charAt(0).toUpperCase()}</span>
        </div>

        <div className="profile-details-div">
          <h3>{user?.name}</h3>

          <p>{user?.role}</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
