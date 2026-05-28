import { NextRequest, NextResponse } from "next/server";
import { Task } from "@/types";

const tasks: Task[] = [
  {
    id: "1",
    title: "Redesign landing page",
    description: "Update the hero section and improve mobile responsiveness",
    priority: "high",
    status: "in-progress",
    dueDate: "2024-02-15",
    assignee: "Shaul N.",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    title: "Fix authentication bug",
    description: "JWT tokens expiring too early in production",
    priority: "high",
    status: "todo",
    dueDate: "2024-02-10",
    assignee: "Shaul N.",
    createdAt: "2024-01-22",
  },
  {
    id: "3",
    title: "Add dark mode support",
    description: "Implement system-aware dark mode using Tailwind",
    priority: "medium",
    status: "todo",
    dueDate: "2024-02-20",
    assignee: "Shaul N.",
    createdAt: "2024-01-23",
  },
  {
    id: "4",
    title: "Write unit tests for API",
    description: "Cover all endpoints with Jest and Supertest",
    priority: "medium",
    status: "done",
    dueDate: "2024-02-05",
    assignee: "Shaul N.",
    createdAt: "2024-01-15",
  },
  {
    id: "5",
    title: "Optimize database queries",
    description: "Reduce N+1 queries in the user dashboard",
    priority: "low",
    status: "done",
    dueDate: "2024-02-01",
    assignee: "Shaul N.",
    createdAt: "2024-01-10",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");

  let filtered = [...tasks];

  if (status) {
    filtered = filtered.filter((t) => t.status === status);
  }
  if (priority) {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  return NextResponse.json({ data: filtered, total: filtered.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newTask: Task = {
    id: String(tasks.length + 1),
    ...body,
    createdAt: new Date().toISOString().split("T")[0],
  };
  tasks.push(newTask);
  return NextResponse.json({ data: newTask }, { status: 201 });
}
