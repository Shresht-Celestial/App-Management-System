import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

import "./DashboardLayoutPage.css";

function DashboardLayoutPage() {

    return (

        <div className="dashboard-layout-page">

            <Sidebar />

            <div className="dashboard-main-page">

                <Navbar />

                <Outlet />

            </div>

        </div>

    )
}

export default DashboardLayoutPage;