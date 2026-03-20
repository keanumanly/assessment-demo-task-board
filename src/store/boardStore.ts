import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { BoardState, Task } from "@/types";
import { SEED_BOARD } from "@/lib/seed";

// ─────────────────────────────────────────────────────────────────────────────
//  Board Store
//  - Uses Zustand with devtools + localStorage persistence
//  - Seeded with mock data on first load
// ─────────────────────────────────────────────────────────────────────────────

export const useBoardStore = create<BoardState>()(
  devtools(
    persist(
      (set, get) => ({
        board:           SEED_BOARD,
        selectedTask:    null,
        isTaskModalOpen: false,
        isLoading:       false,
        error:           null,

        addTask: (taskData) => {
          const now  = new Date().toISOString();
          const id   = uuidv4();
          const col  = get().board.columns.find((c) => c.id === taskData.status);
          const order = col ? col.taskIds.length : 0;

          const newTask: Task = {
            ...taskData,
            id,
            order,
            createdAt: now,
            updatedAt: now,
          };

          set((state) => ({
            board: {
              ...state.board,
              tasks: { ...state.board.tasks, [id]: newTask },
              columns: state.board.columns.map((col) =>
                col.id === taskData.status
                  ? { ...col, taskIds: [...col.taskIds, id] }
                  : col
              ),
              updatedAt: now,
            },
          }));
        },

        updateTask: (id, updates) => {
          const now = new Date().toISOString();
          set((state) => ({
            board: {
              ...state.board,
              tasks: {
                ...state.board.tasks,
                [id]: { ...state.board.tasks[id], ...updates, updatedAt: now },
              },
              updatedAt: now,
            },
          }));
        },

        deleteTask: (id) => {
          const task = get().board.tasks[id];
          if (!task) return;

          set((state) => {
            const { [id]: _removed, ...rest } = state.board.tasks;
            return {
              board: {
                ...state.board,
                tasks: rest,
                columns: state.board.columns.map((col) =>
                  col.id === task.status
                    ? { ...col, taskIds: col.taskIds.filter((tid) => tid !== id) }
                    : col
                ),
                updatedAt: new Date().toISOString(),
              },
            };
          });
        },

        moveTask: (taskId, fromStatus, toStatus, newOrder) => {
          const now = new Date().toISOString();
          set((state) => {
            const task = state.board.tasks[taskId];
            if (!task) return state;

            const updatedTasks = {
              ...state.board.tasks,
              [taskId]: { ...task, status: toStatus, order: newOrder, updatedAt: now },
            };

            const updatedColumns = state.board.columns.map((col) => {
              if (col.id === fromStatus) {
                return { ...col, taskIds: col.taskIds.filter((id) => id !== taskId) };
              }
              if (col.id === toStatus) {
                const newIds = [...col.taskIds.filter((id) => id !== taskId)];
                newIds.splice(newOrder, 0, taskId);
                return { ...col, taskIds: newIds };
              }
              return col;
            });

            return {
              board: { ...state.board, tasks: updatedTasks, columns: updatedColumns, updatedAt: now },
            };
          });
        },

        reorderTask: (taskId, status, newOrder) => {
          const now = new Date().toISOString();
          set((state) => {
            const col = state.board.columns.find((c) => c.id === status);
            if (!col) return state;

            const oldIndex = col.taskIds.indexOf(taskId);
            if (oldIndex === -1) return state;

            const newIds = [...col.taskIds];
            newIds.splice(oldIndex, 1);
            newIds.splice(newOrder, 0, taskId);

            return {
              board: {
                ...state.board,
                columns: state.board.columns.map((c) =>
                  c.id === status ? { ...c, taskIds: newIds } : c
                ),
                updatedAt: now,
              },
            };
          });
        },

        selectTask: (task) => set({ selectedTask: task }),

        openTaskModal: (task) =>
          set({ isTaskModalOpen: true, selectedTask: task ?? null }),

        closeTaskModal: () =>
          set({ isTaskModalOpen: false, selectedTask: null }),

        setLoading: (isLoading) => set({ isLoading }),

        setError: (error) => set({ error }),
      }),
      {
        name: "task-board-storage",
        partialize: (state) => ({ board: state.board }),
        // skipHydration: true,
      }
    ),
    { name: "TaskBoardStore" }
  )
);
