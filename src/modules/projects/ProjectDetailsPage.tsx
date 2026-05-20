import { useParams } from "react-router-dom";

function ProjectDetailsPage() {
  const { projectId } = useParams();

  return <h1>Project Details Page: {projectId}</h1>;
}

export default ProjectDetailsPage;