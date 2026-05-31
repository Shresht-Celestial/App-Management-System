import { FaPlus } from "react-icons/fa6";

import ProjectData from "../../components/ProjectData/ProjectData";

import "./ProjectsPage.css";

import { useNavigate } from "react-router-dom";

// import { useState } from "react";

import type { Project } from "../../Types";

import { useContext, useState } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import { TaskContext } from "../../context/TaskContext";


import { AuthContext } from "../../context/AuthContext";


function ProjectsPage() {
  // const [currentUser] = useState(
  //   JSON.parse(localStorage.getItem("currentUser") || "{}"),
  // );
  const navigate = useNavigate();

  const auth = useContext(AuthContext);
  if(!auth) {
    throw new Error("AuthContext not found");
  }
  const {user} = auth;


  const project = useContext(ProjectContext);
  if (!project) {
    throw new Error("ProjectContext not found");
  }
  const { projects } = project;

  const allProjects = projects;


  const [search, setSearch] = useState("");

  const filteredProjects = allProjects.filter(project => {
    return project.projectName.toLowerCase().includes(search.toLowerCase())
  })

  function redirectToProjectsForm(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault();
    navigate("/dashboardLayout/projects/create");
  }

  return (
    <div className="projects-page-container">
      <div className="projects-page-header">
        <div className="projects-title-div">
          <h1>Projects</h1>

          <p>Manage all your projects from one place.</p>
        </div>

        <button onClick={(e) => redirectToProjectsForm(e)} className="add-project-btn">
          <FaPlus />
          Add Project
        </button>
      </div>

      <div className="projects-search-div">
        <input 
            type="text" 
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
         />
      </div>

      <div className="projects-list-container">
        <div className="projects-list">
        {projects.length === 0 ? (
          <div>
            <h2>No Projects Found</h2>
          </div>
        ) : (
          filteredProjects.map((project: Project) => {
            return (
              <ProjectData
                key={project.id}
                projectId={project.id}
                projectName={project.projectName}
                project={project}
                // taskCount={project.taskCount}
              />
            );
          })
        )}
      </div>
      </div>
    </div>
  );
}

export default ProjectsPage;
