import { v4 as uuid } from "uuid";


export const initialData = () => {
    if (!localStorage.getItem("authUsers")) {
        localStorage.setItem(
            "authUsers",
            JSON.stringify([
                { id: 0, username: "admin", password: "admin123", role: "admin" },
                { id: 1, username: "user1", password: "user123", role: "user" },
                { id: 2, username: "user2", password: "user123", role: "user" }
            ])
        );
    }


    if (!localStorage.getItem("tasks")) {
        localStorage.setItem("tasks", JSON.stringify([]));
    }
};


export const getTasks = () => JSON.parse(localStorage.getItem("tasks"));
export const saveTasks = tasks => localStorage.setItem("tasks", JSON.stringify(tasks));


export const createTask = (title, description, assigneeId) => {
    const tasks = getTasks();
    tasks.push({
        id: uuid(),
        title,
        description,
        assigneeId,
        status: "Pending"
    });
    saveTasks(tasks);
};