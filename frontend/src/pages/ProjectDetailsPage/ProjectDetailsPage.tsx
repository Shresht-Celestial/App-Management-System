import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { ProjectContext } from "../../context/ProjectContext";
import "./ProjectDetailsPage.css";
import { TaskContext } from "../../context/TaskContext";
import type { Project } from "../../Types";
// import { AuthContext } from "../../context/AuthContext";

function ProjectDetailsPage() {
  const { projectId } = useParams();

  const navigate = useNavigate();

  // const auth = useContext(AuthContext);

  // if(!auth) {
  //   throw new Error("AuthContext not found");
  // }

  // const {user} = auth;

  const projectContext = useContext(ProjectContext);
  if (!projectContext) {
    throw new Error("ProjectContext not found");
  }
  const { projects } = projectContext;

  // const singleProject = projects.find((project) => {
  //   return project.id === projectId && project.userId === user?.id;
  // });  

  const currentProject = projects.find((project) => {
    project.id === projectId;
  })

  const task = useContext(TaskContext);

  if (!task) {
    throw new Error("ProjectContext not found");
  }

  const { tasks } = task;

  const projectTasks = tasks.filter((task) => {
    return task.projectId === projectId;
  });

  const todoTasks = tasks.filter((task) => {
    return task.projectId === projectId && task.status === "To-do";
  });

  const completedTasks = tasks.filter((task) => {
    return task.projectId === projectId && task.status === "Done";
  });

  const inProgress = tasks.filter((task) => {
    return task.projectId === projectId && task.status === "InProgress";
  });

  const verifyTasks = tasks.filter((task) => {
    return task.projectId === projectId && task.status === "Verify";
  });

  return (
    <div className="project-details-page-container">
      <div className="project-details-header">
        <div className="project-details-title-div">
          <h1>{currentProject?.projectName}</h1>
        </div>
      </div>

      <div className="project-details-stats-section">
        <div className="project-details-stat-card">
          <h2>{projectTasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="project-details-stat-card">
          <h2>{completedTasks.length}</h2>
          <p>Completed</p>
        </div>

        <div className="project-details-stat-card">
          <h2>{inProgress.length}</h2>
          <p>In Progress</p>
        </div>

        <div className="project-details-stat-card">
          <h2>{todoTasks.length}</h2>
          <p>To-Do</p>
        </div>

         <div className="project-details-stat-card">
          <h2>{verifyTasks.length}</h2>
          <p>Verify</p>
        </div>
      </div>

      <div className="project-description-section"> 
        <h3>Description</h3>
        <textarea 
        // onClick={(e) => {
        //               const updatedTitle = (e: React.MouseEvent<HTMLTextAreaElement, MouseEvent>) => {
        //                 const {name} = e.target;
        //                 name(name.value)
        //               if (!updatedTitle) {
        //                 return;
        //               }
        //               editTask(task.id, updatedTitle);
        //             }}
        className="description-area" name="" id="">{currentProject?.description || "No description added"}</textarea>
      </div>

      <button
        className="board-btn"
        onClick={() => navigate(`/dashboardLayout/projects/${projectId}/board`)}
      >
        Open Board{" "}
        <span>
          <FaArrowRight />
        </span>
      </button>
    </div>
  );
}

export default ProjectDetailsPage;
