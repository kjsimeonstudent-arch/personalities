import React, { useState } from "react";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import { ArrowBack, ArrowForward } from "@mui/icons-material";

import personalities from "./data";

export default function App() {
  const [index, setIndex] = useState(0);
  const [showDesc, setShowDesc] = useState(false);

  const handleNext = () => setIndex((prev) => (prev + 1) % personalities.length);
  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + personalities.length) % personalities.length);

  const current = personalities[index];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "primary.main" }}
      >
        E-Player
      </Typography>

      {/* Identification Section */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        <Paper elevation={3} sx={{ p: 3, width: "100%", maxWidth: 500 }}>
          <Typography variant="h6" gutterBottom>
            Full Name: Ken-zhin Simeon
          </Typography>
          <Typography variant="body1">Subject: CPEITEL-3</Typography>
          <Typography variant="body1">Section: IT-3A</Typography>
        </Paper>
      </Box>

      {/* Personality Card */}
      <Card sx={{ maxWidth: 600, mx: "auto" }}>
        <CardMedia
          component="img"
          height="300"
          image={current.image}
          alt={current.name}
        />
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {current.name}
          </Typography>

          <Button
            variant="outlined"
            onClick={() => setShowDesc(!showDesc)}
            sx={{ mb: 2 }}
          >
            {showDesc ? "Read Less" : "Read More"}
          </Button>

          <Collapse in={showDesc}>
            <Typography variant="body1">{current.description}</Typography>
          </Collapse>

          {/* Navigation */}
          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<ArrowBack />}
              onClick={handlePrev}
            >
              Previous
            </Button>
            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={handleNext}
            >
              Next
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
