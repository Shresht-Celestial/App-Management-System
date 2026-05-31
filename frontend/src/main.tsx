
import ReactDOM from "react-dom/client";

import App from "./App";
import { BrowserRouter } from "react-router-dom";

import "./styles/global.css";
import AuthProvider from "./context/AuthContext";
import ProjectProvider from "./context/ProjectContext";

import TaskProvider from "./context/TaskContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <ProjectProvider>
        <TaskProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </TaskProvider>
    </ProjectProvider>
</AuthProvider>
);
