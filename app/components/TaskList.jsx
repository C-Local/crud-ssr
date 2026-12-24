"use client";
import { useState } from "react";
import styles from "@/app/page.module.css";
import Link from "next/link";

const TaskList = ({ tasks }) => {
  const [taskList, setTaskList] = useState(tasks);

  const handleDelete = async (taskId) => {
    if (!confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setTaskList(taskList.filter((task) => task.id !== taskId));
      } else {
        console.error("Failed to delete task");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className={styles.main}>
      <h1>Task List</h1>
      <ul>
        {taskList.length > 0 ? (
          taskList.map((task) => (
            <li className={styles.task} key={task.id}>
              {task.title} -{" "}
              <Link className={styles.editButton} href={`/edit/${task.id}`}>
                Edit 🔧
              </Link>
              <button
                className={styles.deleteButton}
                onClick={() => handleDelete(task.id)}
              >
                Delete 🗑️
              </button>
            </li>
          ))
        ) : (
          <li>No tasks found</li>
        )}
      </ul>
    </div>
  );
};

export default TaskList;
