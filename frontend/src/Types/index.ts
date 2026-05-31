export type User = {
    id: string;
    email: string;
    password: string;
    name: string;
    role: string;
};

export type Project = {
    id: string;
    userId: string[];
    projectName: string;
    description?: string;
};

export type Task = {
   id: string,
   title: string;
   status: "To-do" | "InProgress" | "Verify" | "Done";
   projectId: string;
   userId?: string;
   assigne: string;
}