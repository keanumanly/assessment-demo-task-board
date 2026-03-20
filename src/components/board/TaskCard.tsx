"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import AvatarGroup from "@mui/material/AvatarGroup";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { cn, PRIORITY_CONFIG, formatDueDate, isOverdue, isDueSoon, getAvatarColor } from "@/utils";
import { useBoardStore } from "@/store/boardStore";
import type { Task } from "@/types";

interface TaskCardProps {
  task:          Task;
  isDragOverlay?: boolean;
}

export default function TaskCard({ task, isDragOverlay = false }: TaskCardProps) {
  const { openTaskModal } = useBoardStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
  };

  const priority    = PRIORITY_CONFIG[task.priority];
  const overdue     = isOverdue(task.dueDate);
  const dueSoon     = isDueSoon(task.dueDate);

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "cursor-grab active:cursor-grabbing transition-shadow",
        isDragging     && "task-card-dragging",
        isDragOverlay  && "task-card-drag-overlay"
      )}
      elevation={isDragOverlay ? 8 : 0}
      sx={{
        border:       "1px solid #e2e8f0",
        borderRadius: "12px !important",
        userSelect:   "none",
        "&:hover": {
          borderColor: "primary.light",
          boxShadow:   "0 4px 16px rgba(79,94,255,0.12)",
        },
      }}
    >
      <CardContent sx={{ p: "12px !important", "&:last-child": { pb: "12px !important" } }}>
        
        <Box className="flex items-start justify-between gap-1 mb-2">
          <Box className="flex flex-wrap gap-1 flex-1">
            {task.labels.slice(0, 2).map((label) => (
              <Chip
                key={label.id}
                label={label.name}
                size="small"
                sx={{
                  height:          18,
                  fontSize:        "0.65rem",
                  fontWeight:      700,
                  backgroundColor: `${label.color}18`,
                  color:           label.color,
                  border:          `1px solid ${label.color}30`,
                  "& .MuiChip-label": { px: 0.75 },
                }}
              />
            ))}
            {task.labels.length > 2 && (
              <Chip
                label={`+${task.labels.length - 2}`}
                size="small"
                sx={{
                  height: 18, fontSize: "0.65rem", fontWeight: 700,
                  backgroundColor: "#f1f5f9", color: "#64748b",
                  "& .MuiChip-label": { px: 0.75 },
                }}
              />
            )}
          </Box>
          <Tooltip title="Options">
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); openTaskModal(task); }}
              sx={{ p: 0.25, color: "text.disabled", "&:hover": { color: "text.secondary" } }}
            >
              <MoreVertIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>

        <Typography
          variant="body2"
          onClick={() => openTaskModal(task)}
          sx={{
            fontWeight:  600,
            fontSize:    "0.82rem",
            lineHeight:  1.4,
            mb:          1,
            cursor:      "pointer",
            "&:hover":   { color: "primary.main" },
          }}
        >
          {task.title}
        </Typography>

        {task.description && (
          <Typography
            variant="caption"
            sx={{
              color:          "text.secondary",
              display:        "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow:       "hidden",
              lineHeight:     1.5,
              mb:             1.5,
            }}
          >
            {task.description}
          </Typography>
        )}

        <Box className="flex items-center justify-between mt-2">
          <Box className="flex items-center gap-1.5">
            <Chip
              label={priority.label}
              size="small"
              sx={{
                height:          18,
                fontSize:        "0.65rem",
                fontWeight:      700,
                backgroundColor: priority.bgColor,
                color:           priority.color,
                "& .MuiChip-label": { px: 0.75 },
              }}
            />

            {task.dueDate && (
              <Box
                className="flex items-center gap-0.5"
                sx={{ color: overdue ? "#ef4444" : dueSoon ? "#f59e0b" : "#94a3b8" }}
              >
                <CalendarTodayIcon sx={{ fontSize: 11 }} />
                <Typography variant="caption" sx={{ fontSize: "0.65rem", fontWeight: 600 }}>
                  {formatDueDate(task.dueDate)}
                </Typography>
              </Box>
            )}
          </Box>

          {task.assignees.length > 0 && (
            <AvatarGroup max={3} sx={{ "& .MuiAvatar-root": { width: 22, height: 22, fontSize: "0.6rem", fontWeight: 700, border: "2px solid #fff" } }}>
              {task.assignees.map((a) => (
                <Tooltip key={a.id} title={a.name}>
                  <Avatar sx={{ backgroundColor: getAvatarColor(a.name), fontSize: "0.6rem" }}>
                    {a.avatar}
                  </Avatar>
                </Tooltip>
              ))}
            </AvatarGroup>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
