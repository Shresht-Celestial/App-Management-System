import { createContext, useEffect, useState } from "react";
import type { Project } from "../Types";

type ProjectContextType = {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  fetchProjects: () => void;
};

export const ProjectContext = createContext<ProjectContextType | null>(null);

function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);

  function fetchProjects() {
    fetch("http://localhost:3000/projects")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.log(error));
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        setProjects,
        fetchProjects,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export default ProjectProvider;







// Fetch all public projects from db.json
// Store them in projects state
// Expose projects + fetchProjects to pages