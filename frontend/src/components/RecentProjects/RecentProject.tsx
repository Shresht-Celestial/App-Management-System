import { FaFolder } from "react-icons/fa6";

import "./RecentProject.css";

type recentProjectProps = {
  projectName: string;
  taskCount?: number;
};

function RecentProject({ projectName, taskCount }: recentProjectProps) {
  return (
    <div className="recent-project-card">
      <div className="recent-project-left-section">
        <div className="recent-project-icon-div">
          <FaFolder className="recent-project-icon" />
        </div>

        <div className="recent-project-details">
          <h3>{projectName}</h3>

          <p>Project Tasks</p>
        </div>
      </div>

      <div className="recent-project-right-section">
        <p>{taskCount || 0} Tasks</p>
      </div>
    </div>
  );
}

export default RecentProject;
