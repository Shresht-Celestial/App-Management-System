import { Link, useParams } from "react-router-dom";
import "./KanbanBoard.css";
import { useContext, useState } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import { TaskContext } from "../../context/TaskContext";
import type { Task } from "../../Types";



function KanbanBoardPage() {
  
  const {projectId} = useParams();

  const[search, setSearch] = useState("");

  const project = useContext(ProjectContext);
  if(!project) {
    throw new Error("Project Context not found");
  }
  const {projects} = project;

  const task = useContext(TaskContext);
  if(!task) {
    throw new Error("Task Context not found");
  }
  const {tasks, addTask, deleteTask, updateTaskStatus, editTask} = task;

  const currentProject = projects.find((project) => {
    return project.id === projectId;
  })

  const currentProjectTasks = tasks.filter((task) => {
    return task.projectId === projectId;
  })

  const searchInCurrentProjectTasks = currentProjectTasks.filter((task) => {
    return task.title.toLowerCase().includes(search.toLowerCase());
  })

  const todoTasks = searchInCurrentProjectTasks.filter((task) => {
    return task.status === "To-do";
  })

  const inProgressTasks = searchInCurrentProjectTasks.filter((task) => {
    return task.status === "InProgress";
  })

  const verifyTasks = searchInCurrentProjectTasks.filter((task) => {
    return task.status === "Verify";
  })

  const doneTasks = searchInCurrentProjectTasks.filter((task) => {
    return task.status === "Done";
  })

  function handleAddTask(status : Task["status"]) {
    const taskTitle = prompt("Enter task...");
    if(!taskTitle){      //If taskTitle is empty/null/undefined then stop function
      return;
    }
    if(!projectId){
      return;
    }

    const newTask: Omit<Task, 'id'> = {
      projectId : projectId,
      title : taskTitle,
      status : status,
      assigne: ""
    };
    addTask(newTask);
  }





























//   const { projectId } = useParams();

//   const project = useContext(ProjectContext);
//   if(!project){
//       throw new Error("ProjectContext not found");
//   }
//   const { projects } = project;

// -
//   const task = useContext(TaskContext);
//   if (!task) {
//     throw new Error("TaskContext not found");
//   }
//   const { tasks, fetchTasks, addTask, deleteTask, updateTaskStatus, editTask } =  task;
   


//   const [search, setSearch] = useState("");

  
  

//   const singleProject = projects.find((project) => {
//     return project.id === projectId;
//   });

//   const projectTasks = tasks.filter((task) => {
//     return task.projectId === projectId;
//   });

//   const searchedTasks = projectTasks.filter((task) => {
//     return task.title.toLowerCase().includes(search.toLowerCase());
//   });

//   const todoTasks = searchedTasks.filter((task) => {
//     return task.status === "To-do";
//   });

//   const progressTasks = searchedTasks.filter((task) => {
//     return task.status === "InProgress";
//   });

//   const verifyTasks = searchedTasks.filter((task) => {
//     return task.status === "Verify";
//   });

//   const doneTasks = searchedTasks.filter((task) => {
//     return task.status === "Done";
//   });

  
//   function handleAddTask(status: Task["status"]) {
//     const taskTitle = prompt("Enter task title");

//     if (!taskTitle) {
//       return;
//     }

//     if (!projectId) {
//       return;
//     }

//     addTask({
//       projectId: Number(projectId),
//       title: taskTitle,
//       status: status,
//     });
//   }

  return (
    <div className="kanban-page">
      <div className="kanban-top">
        <div className="breadcrumb">
          <p className="kanban-breadcrumb">
            <Link className="bread-crumb-link" to="/dashboardLayout/projects">
              Projects
            </Link>{" "}
            &gt;{" "}
            <Link
              className="bread-crumb-link"
              to={`/dashboardLayout/projects/${projectId}/board`}
            >
              {currentProject?.projectName} Board
            </Link>{" "}
            {/* &gt;{" "}
            <Link
              className="bread-crumb-link"
              to={`/dashboardLayout/projects/${projectId}/board`}
            >
              Board
            </Link> */}
          </p>
        </div>

        <div className="kanban-details">
          <h2>{currentProject?.projectName}</h2>

          <div className="search-field" >
            <input
              className="search-field-input"
              type="search"
              placeholder="Search any task ..."
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
          </div>

          <button
            className="add-task-btn"
            onClick={() => handleAddTask("To-do")}
          >
            + Add Task
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {/* ---------------------------------------------------*/}
        <div className="kanban-column todo-column">
          <div className="column-header">
            <h3>To Do</h3>
            <span>{todoTasks.length}</span>
          </div>

          {todoTasks.map((task: Task) => {
            return (
              <div className="task-card" key={task.id}>
                <div className="task-details">
                  <h4>{task.title}</h4>
                  <p>{task.status}</p>
                </div>

                <div className="task-actions">
                  <button
                    onClick={() => {
                      const updatedTitle = prompt("Edit task", task.title);
                      if (!updatedTitle) {
                        return;
                      }
                      editTask(task.id, updatedTitle);
                    }}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>

                <div className="task-manupulations">
                  <button onClick={() => updateTaskStatus(task.id, "Verify")}>
                    Verify
                  </button>

                  <button
                    onClick={() => updateTaskStatus(task.id, "InProgress")}
                  >
                    Progress
                  </button>

                  <button onClick={() => updateTaskStatus(task.id, "Done")}>
                    Done
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="kanban-column progress-column">
          <div className="column-header">
            <h3>In Progress</h3>
            <span>{inProgressTasks.length}</span>
          </div>

          {inProgressTasks.map((task: Task) => {
            return (
              <div className="task-card" key={task.id}>
                <div className="task-details">
                  <h4>{task.title}</h4>
                  <p>{task.status}</p>
                </div>

                <div className="task-actions">
                  <button
                    onClick={() => {
                      const updatedTitle = prompt("Edit task", task.title);
                      if (!updatedTitle) {
                        return;
                      }
                      editTask(task.id, updatedTitle);
                    }}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>

                <div className="task-manupulations">
                  <button onClick={() => updateTaskStatus(task.id, "To-do")}>
                    To-do
                  </button>

                  <button onClick={() => updateTaskStatus(task.id, "Verify")}>
                    Verify
                  </button>

                  <button onClick={() => updateTaskStatus(task.id, "Done")}>
                    Done
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="kanban-column verify-column">
          <div className="column-header">
            <h3>Verify</h3>
            <span>{verifyTasks.length}</span>
          </div>

          {verifyTasks.map((task: Task) => {
            return (
              <div className="task-card" key={task.id}>
                <div className="task-div">
                  <h4>{task.title}</h4>
                  <p>{task.status}</p>
                </div>

                <div className="task-actions">
                  <button
                    onClick={() => {
                      const updatedTitle = prompt("Edit task", task.title);
                      if (!updatedTitle) {
                        return;
                      }
                      editTask(task.id, updatedTitle);
                    }}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>

                <div className="task-manupulations">
                  <button onClick={() => updateTaskStatus(task.id, "To-do")}>
                    To-do
                  </button>

                  <button
                    onClick={() => updateTaskStatus(task.id, "InProgress")}
                  >
                    Progress
                  </button>

                  <button onClick={() => updateTaskStatus(task.id, "Done")}>
                    Done
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="kanban-column done-column">
          <div className="column-header">
            <h3>Done</h3>
            <span>{doneTasks.length}</span>
          </div>

          {doneTasks.map((task: Task) => {
            return (
              <div className="task-card" key={task.id}>
                <div className="task-details">
                  <h4>{task.title}</h4>
                  <p>{task.status}</p>
                </div>

                <div className="task-actions">
                  <button
                    onClick={() => {
                      const updatedTitle = prompt("Edit task", task.title);
                      if (!updatedTitle) {
                        return;
                      }
                      editTask(task.id, updatedTitle);
                    }}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>

                <div className="task-manupulations">
                  <button onClick={() => updateTaskStatus(task.id, "To-do")}>
                    To-do
                  </button>

                  <button
                    onClick={() => updateTaskStatus(task.id, "InProgress")}
                  >
                    Progress
                  </button>

                  <button onClick={() => updateTaskStatus(task.id, "Verify")}>
                    Verify
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default KanbanBoardPage;
