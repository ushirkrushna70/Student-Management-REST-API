const express = require("express");
const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Student Management REST API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === "P2002") {
    return res.status(409).json({ message: "Email already exists" });
  }
  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
