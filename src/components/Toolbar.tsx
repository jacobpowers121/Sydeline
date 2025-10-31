"use client";

import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar as MUIToolbar,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { themeStore } from "../stores";

const ToolbarComponent = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Initialize store from localStorage only on client
    themeStore.initialize();
    setMounted(true);
  }, []);

  return (
    <AppBar position="static">
      <MUIToolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Next.js with Material UI
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" suppressHydrationWarning>
            {mounted ? (themeStore.mode === "light" ? "Light" : "Dark") : "Light"} Mode
          </Typography>
          <IconButton
            onClick={() => themeStore.toggleMode()}
            color="inherit"
            aria-label="toggle theme"
          >
            {mounted && themeStore.mode === "dark" ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>
      </MUIToolbar>
    </AppBar>
  );
};

// Wrap with observer to react to MobX store changes
export default observer(ToolbarComponent);
