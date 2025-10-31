"use client";

import { createTheme } from "@mui/material/styles";

export const createAppTheme = (mode: "light" | "dark") => {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#dc004e",
      },
    },
  });
};

export default createAppTheme("light");
