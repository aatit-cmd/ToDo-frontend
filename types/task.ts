
export type TaskPriority = "High" | "Medium" | "Low";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt?: string;
  updatedAt?: string;
};

export type FilterType = "all" | "pending" | "completed";
