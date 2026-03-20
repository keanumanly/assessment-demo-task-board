"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main:        "#4f5eff",
      light:       "#748bff",
      dark:        "#3a3ff5",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#00bfa5",
    },
    background: {
      default: "#f8fafc",
      paper:   "#ffffff",
    },
    text: {
      primary:   "#0f172a",
      secondary: "#64748b",
    },
  },
  typography: {
    fontFamily: "inherit",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight:    600,
          borderRadius:  8,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, fontSize: "0.7rem" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 16 },
      },
    },
  },
});
