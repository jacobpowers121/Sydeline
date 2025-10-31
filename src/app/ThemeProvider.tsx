"use client";

import React, { useEffect, useState } from "react";
import { ThemeProvider as MUIThemeProvider, CssBaseline } from "@mui/material";
import { observer } from "mobx-react-lite";
import { createAppTheme } from "./theme";
import { themeStore } from "../stores";

const ThemeProviderComponent: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Initialize store from localStorage only on client
    themeStore.initialize();
    setMounted(true);
  }, []);

  // Observer will make this component re-render when themeStore.mode changes
  // So we can directly access themeStore.mode here
  const displayTheme = mounted 
    ? createAppTheme(themeStore.mode) 
    : createAppTheme("light");

  return (
    <MUIThemeProvider theme={displayTheme}>
      <CssBaseline />
      {children}
    </MUIThemeProvider>
  );
};

// Wrap with observer to make it reactive to MobX changes
export const ThemeProvider = observer(ThemeProviderComponent);
