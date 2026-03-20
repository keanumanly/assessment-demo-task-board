"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import AddIcon from "@mui/icons-material/Add";
import { cn } from "@/utils";
import { useBoardStore } from "@/store/boardStore";
import type { Column, Task } from "@/types";
import TaskCard from "./TaskCard";

interface BoardColumnProps {
  column: Column;
  tasks:  Task[];
}

export default function BoardColumn({ column, tasks }: BoardColumnProps) {
  const { openTaskModal } = useBoardStore();
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <Box
      className={cn(
        "flex flex-col w-72 flex-shrink-0 rounded-2xl border transition-all duration-200",
        isOver ? "column-drop-active" : "border-slate-200"
      )}
      sx={{ backgroundColor: "#f8fafc", minHeight: 120, maxHeight: "calc(100vh - 112px)" }}
    >
      <Box className="flex items-center justify-between px-4 pt-4 pb-3">
        <Box className="flex items-center gap-2">
          <Box
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            sx={{ backgroundColor: column.color }}
          />
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.04em", textTransform: "uppercase" }}
          >
            {column.title}
          </Typography>
        </Box>

        <Box className="flex items-center gap-1">
          <Chip
            label={tasks.length}
            size="small"
            sx={{
              height: 20,
              fontSize: "0.7rem",
              fontWeight: 700,
              backgroundColor: "#e2e8f0",
              color: "#475569",
              "& .MuiChip-label": { px: 1 },
            }}
          />
          <Tooltip title={`Add task to ${column.title}`}>
            <IconButton
              size="small"
              onClick={() => openTaskModal({ status: column.id } as Task)}
              sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <Box sx={{ height: 2, backgroundColor: column.color, mx: 2, borderRadius: 1, mb: 1 }} />

      <Box
        ref={setNodeRef}
        className="flex-1 overflow-y-auto board-column-scroll px-3 pb-3 flex flex-col gap-2"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <Box
            className="flex items-center justify-center rounded-xl border-2 border-dashed"
            sx={{ height: 80, borderColor: "#e2e8f0", color: "text.disabled" }}
          >
            <Typography variant="caption">Drop tasks here</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
