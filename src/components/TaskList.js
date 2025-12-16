import { useEffect, useState } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { getTasks, saveTasks } from "../utils/storage";

const ItemTypes = {
  TASK: "TASK",
};

const Task = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TASK,
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className="task"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <h3 className="admin-task-title">{task.title}</h3>
      <h4 className="admin-task-desc">({task.description})</h4>
      <h4 className="admin-task-status">Assigned to : User {task.assigneeId}</h4>
    </div>
  );
};


const User = ({ user, onDrop }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.TASK,
    drop: (task) => onDrop(task.id, user.id),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className="user"
      style={{
        backgroundColor: isOver ? "#e0f2fe" : "#fff",
      }}
    >
      {user.username}
    </div>
  );
};


export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const users =
    JSON.parse(localStorage.getItem("authUsers"))?.filter(
      (u) => u.role === "user"
    ) || [];

  useEffect(() => {
    setTasks(getTasks());
  }, [tasks]);

  const reassign = (taskId, userId) => {
    
      const allTasks = getTasks();

      const updatedTasks = allTasks.map((task) =>
          task.id === taskId
          ? {
              ...task,
              assigneeId: userId,
              status: "Pending",
              }
          : task
      );

      saveTasks(updatedTasks);
      setTasks(updatedTasks);
  };


  return (
    <DndProvider backend={HTML5Backend}>
      <h3>Drag Tasks to Users</h3>

      <div className="board">
        <div className="admin-task-container">
          <h4>Tasks</h4>

          {tasks.length === 0 ? (
            <p>No tasks created yet</p>
          ) : (
            tasks.map((task) => <Task key={task.id} task={task} />)
          )}
        </div>
        <div>
          <h4>Users</h4>

          {users.length === 0 ? (
            <p>No users available</p>
          ) : (
            users.map((user) => (
              <User key={user.id} user={user} onDrop={reassign} />
            ))
          )}
        </div>
      </div>
    </DndProvider>
  );
}
