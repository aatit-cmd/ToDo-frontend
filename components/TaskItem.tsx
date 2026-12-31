
"use client";

type TaskItemProps = {
  task: {
    id: number;
    title: string;
    completed: boolean;
    priority: "High" | "Medium" | "Low";
  };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  const priorityStyles = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-yellow-50 text-yellow-700",
    Low: "bg-green-50 text-green-600",
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-100 bg-white p-4 transition hover:border-gray-200 hover:shadow-sm">
      <div className="flex min-w-0 items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="h-4 w-4 accent-blue-600"
        />

        <span
          className={`truncate text-sm ${
            task.completed
              ? "text-gray-400 line-through"
              : "text-gray-700"
          }`}
        >
          {task.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>

        <button
          type="button"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task.id)}
          className="rounded-md px-2 py-1 text-sm text-gray-400 hover:bg-red-50 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
