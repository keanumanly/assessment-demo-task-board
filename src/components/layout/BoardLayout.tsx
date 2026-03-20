"use client";

import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import AddIcon from "@mui/icons-material/Add";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useBoardStore } from "@/store/boardStore";

interface BoardLayoutProps {
  children: React.ReactNode;
}

export default function BoardLayout({ children }: BoardLayoutProps) {
  const { board, openTaskModal } = useBoardStore();

  return (
    <Box className="flex flex-col h-screen bg-slate-50">
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "#fff",
          borderBottom: "1px solid #e2e8f0",
          color: "text.primary",
        }}
      >
        <Toolbar className="gap-3">
          <Box className="flex items-center gap-2 mr-4">
            <Box
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              sx={{ background: "linear-gradient(135deg, #4f5eff, #748bff)" }}
            >
              <DashboardIcon sx={{ fontSize: 18, color: "#fff" }} />
            </Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em" }}
            >
              TaskBoard
            </Typography>
          </Box>

          <Box className="flex-1">
            <Typography
              variant="body2"
              sx={{ fontWeight: 600, color: "text.primary" }}
            >
              {board.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {Object.keys(board.tasks).length} tasks
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            size="small"
            onClick={() => openTaskModal()}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            Add Task
          </Button>

          <Tooltip title="Demo User">
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: "0.75rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #4f5eff, #00bfa5)",
                cursor: "pointer",
              }}
            >
              DU
            </Avatar>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Box component="main" className="flex-1 overflow-hidden">
        {children}
      </Box>
    </Box>
  );
}
