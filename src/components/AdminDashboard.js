import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getTasks } from "../utils/storage";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function AdminDashboard() {
  const { logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const handleTaskAdded = () => {
    setTasks(getTasks());
  };

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Admin Dashboard</h2>
        <button className="login-btn logout" onClick={logout}>
          Logout
        </button>
      </header>

      <section>
        <TaskForm onTaskAdded={handleTaskAdded} />
      </section>

      <section>
        <TaskList tasks={tasks} />
      </section>
    </div>
  );
}
