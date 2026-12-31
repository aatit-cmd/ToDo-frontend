
import { Task } from "../types/task";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Fetch all tasks
export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(`${API_URL}/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const data = await response.json();

  return data.map((task: any) => ({
    id: task._id,
    title: task.title,
    completed: task.completed,
    priority: task.priority || "Medium",
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  }));
};

// Create a task
export const addTask = async (
  task: Pick<Task, "title" | "priority">
): Promise<Task> => {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  const data = await response.json();

  return {
    id: data._id,
    title: data.title,
    completed: data.completed,
    priority: data.priority || "Medium",
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};

// Update a task
export const updateTask = async (
  id: string,
  updates: Partial<Task>
): Promise<Task> => {
  const { id: _id, createdAt, updatedAt, ...updateData } = updates;

  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateData),
  });

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  const data = await response.json();

  return {
    id: data._id,
    title: data.title,
    completed: data.completed,
    priority: data.priority || "Medium",
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};

// Delete a task
export const deleteTask = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
};
