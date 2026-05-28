"use client";

import { Task } from "@/types";
import { Clock, User, AlertCircle } from "lucide-react";
import clsx from "clsx";

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

const priorityConfig = {
  high: { label: "High", className: "bg-red-100 text-red-700" },
  medium: { label: "Medium", className: "bg-yellow-100 text-yellow-700" },
  low: { label: "Low", className: "bg-green-100 text-green-700" },
};

const statusConfig = {
  todo: { label: "To Do", className: "bg-gray-100 text-gray-600" },
  "in-progress": { label: "In Progress", className: "bg-blue-100 text-blue-700" },
  done: { label: "Done", className: "bg-emerald-100 text-emerald-700" },
};

export default function TaskCard({ task, onStatusChange }: TaskCardProps) {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">{task.title}</h3>
        <span className={clsx("text-xs font-medium px-2 py-1 rounded-full shrink-0", priority.className)}>
          {priority.label}
        </span>
      </div>

      <p className="text-gray-500 text-xs mb-4 leading-relaxed">{task.description}</p>

      <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {task.dueDate}
        </span>
        <span className="flex items-center gap-1">
          <User size={12} />
          {task.assignee}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className={clsx("text-xs font-medium px-2 py-1 rounded-full", status.className)}>
          {status.label}
        </span>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as Task["status"])}
          className="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-600 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
}
