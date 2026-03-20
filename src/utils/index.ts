import { type ClassValue, clsx } from "clsx";
import { format, formatDistanceToNow, isPast, isToday } from "date-fns";
import type { TaskPriority, TaskStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; color: string; bgColor: string; chipColor: "default" | "primary" | "warning" | "error" }
> = {
  low:      { label: "Low",      color: "#64748b", bgColor: "#f1f5f9", chipColor: "default"  },
  medium:   { label: "Medium",   color: "#f59e0b", bgColor: "#fffbeb", chipColor: "warning"  },
  high:     { label: "High",     color: "#3b82f6", bgColor: "#eff6ff", chipColor: "primary"  },
  critical: { label: "Critical", color: "#ef4444", bgColor: "#fef2f2", chipColor: "error"    },
};

export const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; color: string; bgColor: string }
> = {
  "todo":        { label: "To Do",       color: "#64748b", bgColor: "#f1f5f9" },
  "in-progress": { label: "In Progress", color: "#3b82f6", bgColor: "#eff6ff" },
  "review":      { label: "In Review",   color: "#f59e0b", bgColor: "#fffbeb" },
  "done":        { label: "Done",        color: "#22c55e", bgColor: "#f0fdf4" },
};

export function formatDueDate(date: string | null): string {
  if (!date) return "";
  return format(new Date(date), "MMM d, yyyy");
}

export function formatRelativeDate(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function isDueSoon(date: string | null): boolean {
  if (!date) return false;
  const d = new Date(date);
  const threeDaysFromNow = new Date();
  threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
  return d <= threeDaysFromNow && !isPast(d);
}

export function isOverdue(date: string | null): boolean {
  if (!date) return false;
  return isPast(new Date(date)) && !isToday(new Date(date));
}

const AVATAR_COLORS = [
  "#4f5eff", "#00bfa5", "#ff9800", "#e91e63",
  "#9c27b0", "#3b82f6", "#22c55e", "#f59e0b",
];

export function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
