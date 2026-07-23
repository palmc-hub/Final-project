const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const APP_MESSAGE =
  process.env.APP_MESSAGE || "Welcome to my Express-powered dashboard!";

// JSON parsing middleware
app.use(express.json());

// Simple request-logging middleware
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
});

// Serve front-end files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Temporary in-memory data
let items = [
  {
    id: 1,
    name: "Complete Express API",
    category: "Back-End",
    description: "Build GET and POST routes with Express.js."
  },
  {
    id: 2,
    name: "Connect Dashboard",
    category: "Front-End",
    description: "Fetch and display data from the live API."
  },
  {
    id: 3,
    name: "Deploy Application",
    category: "Cloud",
    description: "Publish the application using Render."
  }
];

// GET all items
app.get("/api/items", (req, res) => {
  res.status(200).json({
    message: APP_MESSAGE,
    count: items.length,
    items
  });
});

// POST a new item
app.post("/api/items", (req, res) => {
  const { name, category, description } = req.body;

  if (!name || !category || !description) {
    return res.status(400).json({
      error: "Name, category, and description are required."
    });
  }

  const newItem = {
    id: items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1,
    name: name.trim(),
    category: category.trim(),
    description: description.trim()
  };

  items.push(newItem);

  res.status(201).json({
    message: "Item added successfully.",
    item: newItem
  });
});

// Health-check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    environment: process.env.NODE_ENV || "development"
  });
});

// Send index.html for unknown browser routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
