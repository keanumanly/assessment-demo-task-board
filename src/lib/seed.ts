import { v4 as uuidv4 } from "uuid";
import type { Board, TaskAssignee, TaskLabel } from "@/types";

export const ASSIGNEES: TaskAssignee[] = [
  { id: "u1", name: "Alex Rivera",  avatar: "AR", email: "alex@demo.com"  },
  { id: "u2", name: "Jordan Kim",   avatar: "JK", email: "jordan@demo.com" },
  { id: "u3", name: "Morgan Lee",   avatar: "ML", email: "morgan@demo.com" },
  { id: "u4", name: "Sam Patel",    avatar: "SP", email: "sam@demo.com"   },
];

export const LABELS: TaskLabel[] = [
  { id: "l1", name: "Frontend",  color: "#4f5eff" },
  { id: "l2", name: "Backend",   color: "#00bfa5" },
  { id: "l3", name: "Bug",       color: "#f44336" },
  { id: "l4", name: "Feature",   color: "#ff9800" },
  { id: "l5", name: "Design",    color: "#9c27b0" },
  { id: "l6", name: "DevOps",    color: "#607d8b" },
];

const now = new Date().toISOString();

const t1 = uuidv4(), t2 = uuidv4(), t3 = uuidv4(), t4 = uuidv4();
const t5 = uuidv4(), t6 = uuidv4(), t7 = uuidv4(), t8 = uuidv4();

export const SEED_BOARD: Board = {
  id:          uuidv4(),
  name:        "Sprint 1 — Task Board Demo",
  description: "Assessment demo showing drag-and-drop Kanban functionality.",
  createdAt:   now,
  updatedAt:   now,
  columns: [
    { id: "todo",        title: "To Do",       color: "#64748b", taskIds: [t1, t2] },
    { id: "in-progress", title: "In Progress", color: "#3b82f6", taskIds: [t3, t4] },
    { id: "review",      title: "In Review",   color: "#f59e0b", taskIds: [t5, t6] },
    { id: "done",        title: "Done",        color: "#22c55e", taskIds: [t7, t8] },
  ],
  tasks: {
    [t1]: {
      id: t1, title: "Design onboarding flow",
      description: "Create wireframes and high-fidelity mockups for the new user onboarding experience.",
      status: "todo", priority: "high", order: 0,
      labels: [LABELS[4], LABELS[0]], assignees: [ASSIGNEES[0]],
      dueDate: "2025-04-10", createdAt: now, updatedAt: now,
    },
    [t2]: {
      id: t2, title: "Set up CI/CD pipeline",
      description: "Configure GitHub Actions workflows for automated testing and deployment.",
      status: "todo", priority: "medium", order: 1,
      labels: [LABELS[5]], assignees: [ASSIGNEES[3]],
      dueDate: "2025-04-15", createdAt: now, updatedAt: now,
    },
    [t3]: {
      id: t3, title: "Build task card component",
      description: "Implement the draggable task card with priority badge, labels, and assignee avatars.",
      status: "in-progress", priority: "high", order: 0,
      labels: [LABELS[0], LABELS[3]], assignees: [ASSIGNEES[1]],
      dueDate: "2025-04-08", createdAt: now, updatedAt: now,
    },
    [t4]: {
      id: t4, title: "REST API endpoints",
      description: "Create CRUD endpoints for tasks, columns, and boards using Next.js Route Handlers.",
      status: "in-progress", priority: "critical", order: 1,
      labels: [LABELS[1]], assignees: [ASSIGNEES[2], ASSIGNEES[3]],
      dueDate: "2025-04-07", createdAt: now, updatedAt: now,
    },
    [t5]: {
      id: t5, title: "Zustand store implementation",
      description: "Implement global state management with Zustand, including persistence middleware.",
      status: "review", priority: "high", order: 0,
      labels: [LABELS[0]], assignees: [ASSIGNEES[0]],
      dueDate: "2025-04-05", createdAt: now, updatedAt: now,
    },
    [t6]: {
      id: t6, title: "Fix drag-and-drop z-index bug",
      description: "Dragged cards render behind modal overlay when task modal is open.",
      status: "review", priority: "medium", order: 1,
      labels: [LABELS[2], LABELS[0]], assignees: [ASSIGNEES[1]],
      dueDate: "2025-04-06", createdAt: now, updatedAt: now,
    },
    [t7]: {
      id: t7, title: "Project setup & scaffolding",
      description: "Initialize Next.js project with TypeScript, Tailwind, MUI, and all required dependencies.",
      status: "done", priority: "low", order: 0,
      labels: [LABELS[5]], assignees: [ASSIGNEES[0], ASSIGNEES[1]],
      dueDate: null, createdAt: now, updatedAt: now,
    },
    [t8]: {
      id: t8, title: "Define TypeScript types",
      description: "Create all shared type definitions for Task, Column, Board, and store interfaces.",
      status: "done", priority: "low", order: 1,
      labels: [LABELS[0]], assignees: [ASSIGNEES[2]],
      dueDate: null, createdAt: now, updatedAt: now,
    },
  },
};
