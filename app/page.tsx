
"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import TaskStats from "@/components/TaskStats";
import TaskInput from "@/components/TaskInput";
import TaskFilters from "@/components/TaskFilters";
import TaskList from "@/components/TaskList";

import type { Task, TaskPriority, FilterType } from "@/types/task";

import {
  getTasks,
  addTask as createTask,
  updateTask,
  deleteTask as removeTask,
} from "@/api/api";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from MongoDB when the page loads
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load tasks. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async (title: string, priority: string) => {
    try {
      const newTask = await createTask({
        title,
        priority: priority as TaskPriority,
      });

      setTasks((previousTasks) => [...previousTasks, newTask]);
    } catch (error) {
      console.error("Failed to add task:", error);
      alert("Could not add task. Please try again.");
    }
  };

  // Toggle completed status
  const toggleTask = async (id: string) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    try {
      const updated = await updateTask(id, {
        completed: !task.completed,
      });

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === id ? updated : item
        )
      );
    } catch (error) {
      console.error("Failed to update task:", error);
      alert("Could not update task.");
    }
  };

  // Delete a task
  const deleteTask = async (id: string) => {
    try {
      await removeTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );
    } catch (error) {
      console.error("Failed to delete task:", error);
      alert("Could not delete task.");
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "pending") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-8">
        <Header />

        <div className="mt-8">
          <TaskStats
            total={totalTasks}
            completed={completedTasks}
            pending={pendingTasks}
          />
        </div>

        <div className="mt-8">
          <TaskInput onAddTask={addTask} />
        </div>

        <div className="mt-8">
          <TaskFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        <div className="mt-5">
          {loading ? (
            <p className="text-gray-500">Loading tasks...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        </div>
      </main>
    </div>
  );
}
