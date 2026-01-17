const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/prioritytask");

// API to add task
app.post("/tasks", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.send("Task added");
});

// API to get tasks (DSA used here)
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();

  // 🔹 DSA: Sorting by priority
  tasks.sort((a, b) => a.priority - b.priority);

  res.json(tasks);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
