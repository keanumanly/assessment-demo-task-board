"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import Box from "@mui/material/Box";
import { useBoardStore } from "@/store/boardStore";
import type { Task, TaskStatus } from "@/types";
import BoardColumn from "./BoardColumn";
import TaskCard    from "./TaskCard";
import TaskModal   from "./TaskModal";

export default function KanbanBoard() {
  const { board, moveTask, reorderTask } = useBoardStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Require pointer to move 8px before activating drag (prevents accidental drags on click)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  function handleDragStart(event: DragStartEvent) {
    const task = board.tasks[event.active.id as string];
    setActiveTask(task ?? null);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeId  = active.id  as string;
    const overId    = over.id    as string;
    const activeTask = board.tasks[activeId];
    if (!activeTask) return;

    // Determine destination column
    const overTask   = board.tasks[overId];
    const destStatus = overTask
      ? overTask.status
      : (overId as TaskStatus); // dropped directly on a column droppable

    if (activeTask.status !== destStatus) {
      const destCol    = board.columns.find((c) => c.id === destStatus);
      const newOrder   = destCol ? destCol.taskIds.length : 0;
      moveTask(activeId, activeTask.status, destStatus, newOrder);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over || active.id === over.id) return;

    const activeId   = active.id as string;
    const overId     = over.id   as string;
    const activeTask  = board.tasks[activeId];
    const overTask    = board.tasks[overId];

    if (!activeTask) return;

    // Re-order within same column
    if (overTask && activeTask.status === overTask.status) {
      const col      = board.columns.find((c) => c.id === activeTask.status)!;
      const newIndex = col.taskIds.indexOf(overId);
      reorderTask(activeId, activeTask.status, newIndex);
    }
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <Box
          className="flex gap-4 h-full p-4 overflow-x-auto"
          sx={{ alignItems: "flex-start" }}
        >
          {board.columns.map((column) => {
            const tasks = column.taskIds
              .map((id) => board.tasks[id])
              .filter(Boolean) as Task[];

            return (
              <BoardColumn
                key={column.id}
                column={column}
                tasks={tasks}
              />
            );
          })}
        </Box>

        {/* ── Drag Overlay (card that follows cursor) ── */}
        <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
          {activeTask && (
            <TaskCard task={activeTask} isDragOverlay />
          )}
        </DragOverlay>
      </DndContext>

      {/* ── Task Modal ── */}
      <TaskModal />
    </>
  );
}
