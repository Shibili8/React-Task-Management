import { useState } from "react";
import { createTask } from "../utils/storage";

export default function TaskForm({ onTaskAdded }) {
  const users =
    JSON.parse(localStorage.getItem("authUsers"))?.filter(
      (u) => u.role === "user"
    ) || [];

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [assignee, setAssignee] = useState(users[0]?.id || "");

  const submit = (e) => {
    e.preventDefault();

    if (!title || !desc || !assignee) return;

    createTask(title, desc, assignee);

    onTaskAdded();

    setTitle("");
    setDesc("");
    setAssignee(users[0]?.id)
  };

  return (
    <form onSubmit={submit} className="form-container">
      <h3>Create Task</h3>

      <label className="label">Title</label>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label className="label">Description</label>
      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <label className="label">Assigned to</label>
      <select
        className="assigned-selection"
        value={assignee}
        onChange={(e) => setAssignee(Number(e.target.value))}
      >
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.username}
          </option>
        ))}
      </select>

      <button className="form-btn" type="submit">
        Add Task
      </button>
    </form>
  );
}
