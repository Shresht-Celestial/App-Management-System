import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaFolder, FaAngleRight } from "react-icons/fa6";

import "./ProjectData.css";

import { TaskContext } from "../../context/TaskContext";
import { ProjectContext } from "../../context/ProjectContext";
import { AuthContext } from "../../context/AuthContext";

import type { Project } from "../../Types";

type ProjectDataProps = {
    projectId: string;
    projectName: string;
    project: Project;
};

function ProjectData({ projectId, projectName, project }: ProjectDataProps) {
    const navigate = useNavigate();

    const auth = useContext(AuthContext);

    if(!auth){
        throw new Error("AuthContext not found");
    }

    const { user } = auth;

    const projectContext = useContext(ProjectContext);

    if(!projectContext){
        throw new Error("ProjectContext not found");
    }

    const { fetchProjects } = projectContext;

    const taskContext = useContext(TaskContext);

    if(!taskContext){
        throw new Error("TaskContext not found");
    }

    const { tasks } = taskContext;

    const projectTasks = tasks.filter((task) => {
        return task.projectId === projectId;
    });

    const isEnrolled = user
        ? project.userId?.includes(user.id)
        : false;

    async function handleEnroll() {
        if(!user){
            return;
        }

        const updatedEnrolledUsers = [
            ...project.userId,
            user.id
        ];

        await fetch(`http://localhost:3000/projects/${projectId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                userId: updatedEnrolledUsers,
            }),
        });

        fetchProjects();

        navigate(`/dashboardLayout/projects/${projectId}`);
    }

    return (
        <div className="project-card">

            <div className="project-icon-div">
                <FaFolder className="project-icon" />
            </div>

            <div className="project-description">
                <h2>{projectName}</h2>
                <span>{projectTasks.length} Tasks</span>
            </div>

            <div className="project-routes">
                {
                    isEnrolled ? (
                        <FaAngleRight
                            className="route-icon"
                            onClick={() => navigate(`/dashboardLayout/projects/${projectId}`)}
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={handleEnroll}
                        >
                            Enroll
                        </button>
                    )
                }
            </div>

        </div>
    );
}

export default ProjectData;