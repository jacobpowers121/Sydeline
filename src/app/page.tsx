"use client";

import { Container, Typography, Button, Box, Paper } from "@mui/material";
import { Add } from "@mui/icons-material";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          my: 4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            maxWidth: 600,
          }}
        >
          <Typography variant="h3" component="h1" gutterBottom>
            Welcome to Next.js
          </Typography>
          <Typography variant="h5" component="h2" color="text.secondary">
            with Material UI
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            sx={{ mt: 2 }}
          >
            Get Started
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}


