export type TaskPriority = "low" | "medium" | "high" | "critical";
export type TaskStatus   = "todo" | "in-progress" | "review" | "done";

export interface TaskLabel {
  id:    string;
  name:  string;
  color: string;
}

export interface TaskAssignee {
  id:     string;
  name:   string;
  avatar: string;
  email:  string;
}

export interface Task {
  id:          string;
  title:       string;
  description: string;
  status:      TaskStatus;
  priority:    TaskPriority;
  labels:      TaskLabel[];
  assignees:   TaskAssignee[];
  dueDate:     string | null;  
  createdAt:   string;         
  updatedAt:   string;         
  order:       number;
}

export interface Column {
  id:      TaskStatus;
  title:   string;
  color:   string;
  taskIds: string[];
}

export interface Board {
  id:          string;
  name:        string;
  description: string;
  columns:     Column[];
  tasks:       Record<string, Task>;
  createdAt:   string;
  updatedAt:   string;
}

export interface BoardState {
  board:           Board;
  selectedTask:    Task | null;
  isTaskModalOpen: boolean;
  isLoading:       boolean;
  error:           string | null;

  addTask:          (task: Omit<Task, "id" | "createdAt" | "updatedAt" | "order">) => void;
  updateTask:       (id: string, updates: Partial<Task>) => void;
  deleteTask:       (id: string) => void;
  moveTask:         (taskId: string, fromStatus: TaskStatus, toStatus: TaskStatus, newOrder: number) => void;
  reorderTask:      (taskId: string, status: TaskStatus, newOrder: number) => void;
  selectTask:       (task: Task | null) => void;
  openTaskModal:    (task?: Task) => void;
  closeTaskModal:   () => void;
  setLoading:       (loading: boolean) => void;
  setError:         (error: string | null) => void;
}

export interface DragItem {
  id:     string;
  type:   "task";
  status: TaskStatus;
}

export type ModalMode = "create" | "edit" | "view";
