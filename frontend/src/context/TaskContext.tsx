import { createContext, useEffect, useState } from "react";
import type { Task } from "../Types";

type TaskContextType = {
    tasks: Task[];
    fetchTasks: () => void;
    addTask: (newTask: Omit<Task, "id">) => void;
    deleteTask: (taskId: string) => void;
    editTask: (taskID: string, updatedTitle: string) => void;
    updateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
};

export const TaskContext = createContext<TaskContextType | null>(null);

function TaskProvider({ children }: { children: React.ReactNode }) {

    const [tasks, setTasks] = useState<Task[]>([]);

    function fetchTasks() {

        fetch("http://localhost:3000/tasks")
            .then((response) => response.json())
            .then((data) => setTasks(data))
            .catch((error) => console.log(error));
    }

    function addTask(newTask: Omit<Task, "id">) {

        fetch("http://localhost:3000/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newTask),
        })
            .then((response) => response.json())
            .then(() => fetchTasks())
            .catch((error) => console.log(error));
    }

    function deleteTask(taskId: string) {

        fetch(`http://localhost:3000/tasks/${taskId}`, {
            method: "DELETE",
        })
            .then(() => fetchTasks())
            .catch((error) => console.log(error));
    }

    function updateTaskStatus(taskId: string, newStatus: Task["status"]) {

        fetch(`http://localhost:3000/tasks/${taskId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                status: newStatus,
            }),
        })
            .then(() => fetchTasks())
            .catch((error) => console.log(error));
    }

   async function editTask(taskId: string, updatedTitle: string) {

    await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            title: updatedTitle,
        }),
    });

    fetchTasks();
}

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <TaskContext.Provider
            value={{
                tasks,
                fetchTasks,
                addTask,
                deleteTask,
                editTask,
                updateTaskStatus,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export default TaskProvider;