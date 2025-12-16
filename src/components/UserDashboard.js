import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getTasks, saveTasks } from "../utils/storage";


export default function UserDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (user) {
      const allTasks = getTasks();
      const userTasks = allTasks.filter(
        (task) => task.assigneeId === user.id
      );
      setTasks(userTasks);
    }
  }, [user]);

  const markAsCompleted = (taskId) => {
    const allTasks = getTasks();
    const updatedTasks = allTasks.map((task) =>
      task.id === taskId
        ? { ...task, status: "Completed" }
        : task
    );

    saveTasks(updatedTasks);

    setTasks(updatedTasks.filter((t) => t.assigneeId === user.id));
  };

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>User Dashboard</h2>
        <button type="button" className="login-btn logout" onClick={logout}>Logout</button>
      </header>

      {tasks.length === 0 ? (
        <p>No tasks assigned to you</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="user-task-container">
            <div className="user-task-text-container">
            <h4 className="admin-task-title">{task.title}</h4>
            <p>{task.description}</p>
            <p className="admin-task-status">
              <strong>Status:</strong> {task.status}
            </p>
            </div>
            {task.status !== "Completed" && (
              <button onClick={() => markAsCompleted(task.id)}>
                Mark as Completed
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
