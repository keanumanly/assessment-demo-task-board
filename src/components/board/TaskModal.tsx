"use client";

import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useBoardStore } from "@/store/boardStore";
import { ASSIGNEES, LABELS } from "@/lib/seed";
import type { Task, TaskPriority, TaskStatus } from "@/types";
import { PRIORITY_CONFIG, STATUS_CONFIG } from "@/utils";

const EMPTY_FORM: Omit<Task, "id" | "createdAt" | "updatedAt" | "order"> = {
  title:       "",
  description: "",
  status:      "todo",
  priority:    "medium",
  labels:      [],
  assignees:   [],
  dueDate:     null,
};

export default function TaskModal() {
  const { isTaskModalOpen, selectedTask, closeTaskModal, addTask, updateTask, deleteTask } = useBoardStore();

  const isEditing  = !!selectedTask?.id;
  const [form, setForm] = useState(EMPTY_FORM);

  // Sync form state when modal opens
  useEffect(() => {
    if (selectedTask?.id) {
      const { id, createdAt, updatedAt, order, ...rest } = selectedTask;
      setForm(rest);
    } else if (selectedTask) {
      // Pre-filled status from column "Add" button
      setForm({ ...EMPTY_FORM, status: selectedTask.status ?? "todo" });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [selectedTask]);

  function handleSave() {
    if (!form.title.trim()) return;
    if (isEditing && selectedTask) {
      updateTask(selectedTask.id, form);
    } else {
      addTask(form);
    }
    closeTaskModal();
  }

  function handleDelete() {
    if (selectedTask?.id) {
      deleteTask(selectedTask.id);
      closeTaskModal();
    }
  }

  function toggleLabel(labelId: string) {
    const label = LABELS.find((l) => l.id === labelId)!;
    setForm((f) => ({
      ...f,
      labels: f.labels.some((l) => l.id === labelId)
        ? f.labels.filter((l) => l.id !== labelId)
        : [...f.labels, label],
    }));
  }

  function toggleAssignee(assigneeId: string) {
    const assignee = ASSIGNEES.find((a) => a.id === assigneeId)!;
    setForm((f) => ({
      ...f,
      assignees: f.assignees.some((a) => a.id === assigneeId)
        ? f.assignees.filter((a) => a.id !== assigneeId)
        : [...f.assignees, assignee],
    }));
  }

  return (
    <Dialog
      open={isTaskModalOpen}
      onClose={closeTaskModal}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle sx={{ pb: 1, fontWeight: 700 }}>
        <Box className="flex items-center justify-between">
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {isEditing ? "Edit Task" : "New Task"}
          </Typography>
          <Box className="flex items-center gap-1">
            {isEditing && (
              <IconButton size="small" onClick={handleDelete} sx={{ color: "error.main" }}>
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton size="small" onClick={closeTaskModal}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 2.5, display: "flex", flexDirection: "column", gap: 2.5 }}>
        <TextField
          label="Task title"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
          fullWidth
          autoFocus
          size="small"
          error={!form.title.trim()}
          helperText={!form.title.trim() ? "Title is required" : ""}
        />

        <TextField
          label="Description"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          fullWidth
          multiline
          rows={3}
          size="small"
        />

        <Box className="grid grid-cols-2 gap-3">
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as TaskStatus }))}
            size="small"
            fullWidth
          >
            {Object.entries(STATUS_CONFIG).map(([key, val]) => (
              <MenuItem key={key} value={key}>
                <Box className="flex items-center gap-2">
                  <Box className="w-2 h-2 rounded-full" sx={{ backgroundColor: val.color }} />
                  {val.label}
                </Box>
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Priority"
            value={form.priority}
            onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as TaskPriority }))}
            size="small"
            fullWidth
          >
            {Object.entries(PRIORITY_CONFIG).map(([key, val]) => (
              <MenuItem key={key} value={key}>
                <Box className="flex items-center gap-2">
                  <Box className="w-2 h-2 rounded-full" sx={{ backgroundColor: val.color }} />
                  {val.label}
                </Box>
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <TextField
          label="Due Date"
          type="date"
          value={form.dueDate ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value || null }))}
          size="small"
          fullWidth
          InputLabelProps={{ shrink: true }}
        />

        <Box>
          <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary", mb: 1, display: "block" }}>
            Labels
          </Typography>
          <Box className="flex flex-wrap gap-1.5">
            {LABELS.map((label) => {
              const selected = form.labels.some((l) => l.id === label.id);
              return (
                <Chip
                  key={label.id}
                  label={label.name}
                  size="small"
                  onClick={() => toggleLabel(label.id)}
                  sx={{
                    fontWeight:      700,
                    fontSize:        "0.7rem",
                    cursor:          "pointer",
                    backgroundColor: selected ? `${label.color}20` : "#f1f5f9",
                    color:           selected ? label.color : "#64748b",
                    border:          `1.5px solid ${selected ? label.color : "transparent"}`,
                    "&:hover":       { backgroundColor: `${label.color}20` },
                  }}
                />
              );
            })}
          </Box>
        </Box>

        <Box>
          <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary", mb: 1, display: "block" }}>
            Assignees
          </Typography>
          <Box className="flex flex-wrap gap-1.5">
            {ASSIGNEES.map((assignee) => {
              const selected = form.assignees.some((a) => a.id === assignee.id);
              return (
                <Chip
                  key={assignee.id}
                  label={assignee.name}
                  size="small"
                  onClick={() => toggleAssignee(assignee.id)}
                  sx={{
                    fontWeight:      600,
                    fontSize:        "0.72rem",
                    cursor:          "pointer",
                    backgroundColor: selected ? "#4f5eff18" : "#f1f5f9",
                    color:           selected ? "#4f5eff"   : "#64748b",
                    border:          `1.5px solid ${selected ? "#4f5eff" : "transparent"}`,
                    "&:hover":       { backgroundColor: "#4f5eff14" },
                  }}
                />
              );
            })}
          </Box>
        </Box>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button onClick={closeTaskModal} color="inherit" variant="outlined" size="small">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          size="small"
          disabled={!form.title.trim()}
        >
          {isEditing ? "Save Changes" : "Create Task"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
