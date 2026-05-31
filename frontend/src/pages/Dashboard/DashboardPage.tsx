import { FaFolder, FaListCheck, FaClock, FaCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useContext } from "react";

import "./DashboardPage.css";
import StatCard from "../../components/StatCards/StatCard";
import RecentProject from "../../components/RecentProjects/RecentProject";
import { ProjectContext } from "../../context/ProjectContext";
import type { Project } from "../../Types";

import { AuthContext } from "../../context/AuthContext";
// import { TaskContext } from "../../context/TaskContext";

// type Task = {
//   id: string;
//   projectId: string;
//   title: string;
//   status: "To-do" | "InProgress" | "Verify" | "Done";
// };

function DashboardPage() {

  // const user = JSON.parse(localStorage.getItem("currentUser") || "{}");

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


  // const userProjects = projects.filter((project) => {
  //    return project.userId === user?.id;
  // })

  console.log(projects.length)


//   const task = useContext(TaskContext);
//   if (!task) {
//     throw new Error("ProjectContext not found");
//   }
//   const { tasks } = task;

//   const userTasks = tasks.filter((task) => {
//   return task.projectId === project?.id;
// });

//   const completed = tasks.filter((task) => {
//     return task.status === "Done";
//   });

//   const inProgress = tasks.filter((task) => {
//     return task.status === "InProgress";
//   });

  return (
    <div className="dashboard-page-container">
      <div className="dashboard-top-section">
        <StatCard
          title="Total Projects"
          count={projects.length}
          icon={<FaFolder />}
        />

        <StatCard
          title="Total Tasks"
          count={0}
          icon={<FaListCheck />}
        />

        <StatCard 
            title="In Progress" 
            count={0} 
            icon={<FaClock />} 
        />

        <StatCard title="Completed" count={0} icon={<FaCircleCheck />} />
      </div>

      <div className="dashboard-bottom-section">
        <div className="recent-project-container">
          <div className="recent-project-header">
            <h2>Recent Projects</h2>

            <Link to="/dashboardLayout/projects">
              <p>View all</p>
            </Link>
          </div>

          {projects.length === 0 ? (
            <div>
              <h3>No projects yet added</h3>
            </div>
          ) : (
            projects.map((project: Project) => {
              return (
                <RecentProject
                  key={project.id}
                  projectName={project.projectName}
                  // taskCount={project.taskCount || 0}
                />
              );
            })
          )}
        </div>

        <div className="task-overview-container">
          <h2>Task Overview</h2>

          <div className="task-overview-content">
            <p>No task data available yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
