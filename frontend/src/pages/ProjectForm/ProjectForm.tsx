import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./ProjectForm.css";

import { useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";
// import { AuthContext } from "../../context/AuthContext";

function ProjectForm() {

    const [projectName, setProjectName] = useState("");
    const [projectDescription, setProjectDescription] = useState("");
    const [projectTaskCount, setProjectTaskCount] = useState("");

    const navigate = useNavigate();


    // const auth = useContext(AuthContext);
    // if(!auth){     // If ProjectForm is not wrapped inside AuthProvider, auth will become null.
    //     throw new Error("AuthContext not found");
    // }
    // const {user} = auth;


    const project = useContext(ProjectContext);
    if(!project){         
        throw new Error("ProjectContext not found");
    }
    const { fetchProjects } = project;


    async function handleProjectSubmit(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();

        const newProject = {
            userId: [],      //current logged-in user ki id new project ke andar save hogi
            projectName: projectName,
            description: projectDescription,
            taskCount: Number(projectTaskCount)
        };

        try {
            await fetch("http://localhost:3000/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newProject),
            });

            fetchProjects();         //"Fetch latest projects again from server"

            {/* Without fetchProjects()
             Flow becomes:
            Project created in db.json
            ↓
            UI still old
            ↓
            New project not visible immediately */}

            {/* With fetchProjects()
            Flow:
            
            POST request
            ↓
            Project saved in db.json
            ↓
            fetchProjects()
            ↓
            GET latest projects again
            ↓
            React state updates
            ↓
            UI instantly updates */}


            setProjectName("");
            setProjectDescription("");
            setProjectTaskCount("");

            navigate("/dashboardLayout/projects");
        }
        catch(error) {
            console.log(error);
        }
    }

    return (

        <div className="project-form-page">

            <div className="project-form-card">

                <h2>Create New Project</h2>

                <p>Add your project details below.</p>

                <form onSubmit={(e) => handleProjectSubmit(e)}>

                    <label>Project Name</label>

                    <input
                        required
                        type="text"
                        placeholder="Enter project name"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                    />

                    <label>Project Description</label>

                    <textarea
                        required
                        placeholder="Enter project description"
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                    />

                    <label>Project Task Count</label>

                    <input
                        // required
                        type="number"
                        placeholder="Enter task count"
                        value={projectTaskCount}
                        onChange={(e) => setProjectTaskCount(e.target.value)}
                    />

                    <button type="submit">
                        Create Project
                    </button>

                </form>

            </div>

        </div>
    );
}

export default ProjectForm;