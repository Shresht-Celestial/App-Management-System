import { Routes, Route } from "react-router-dom";

import LoginPage from "../pages/Login/LoginPage";
import DashboardLayoutPage from "../layouts/DashboardLayoutPage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import ProjectsPage from "../pages/Projects/ProjectsPage";
import ProjectDetailsPage from "../pages/ProjectDetailsPage/ProjectDetailsPage";
import PageNotFound from "../pages/PageNotFound";
import KanbanBoard from "../pages/KanbanBoard/KanbanBoard";

import SignupPage from "../pages/Signup/SignupPage";

import ProjectForm from "../pages/ProjectForm/ProjectForm";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route path="/dashboardLayout" element={<DashboardLayoutPage />}>
        <Route index element={<DashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/create" element={<ProjectForm />} />
        <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
        <Route path="projects/:projectId/board" element={<KanbanBoard />} />
      </Route>

      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  );
}

export default AppRoutes;
