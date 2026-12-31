
"use client";

import TaskItem from "./TaskItem";

type Task = {
  id: number;
  title: string;
  completed: boolean;
  priority: "High" | "Medium" | "Low";
};

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-white py-12 text-center">
        <p className="text-sm font-medium text-gray-500">
          No tasks found
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Add a task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
