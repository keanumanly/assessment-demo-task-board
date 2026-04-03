import axios from "axios";

const client = axios.create({ baseURL: "/api" });

export const tasksApi = {
  create: (data: Omit<Task, "id">) => client.post<Task>("/tasks", data),
  update: (id: string, data: Partial<Task>) => client.put<Task>(`/tasks/${id}`, data),
  delete: (id: string) => client.delete(`/tasks/${id}`),
  list:   () => client.get<Task[]>("/tasks"),
};