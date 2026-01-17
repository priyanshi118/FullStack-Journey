const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  name: String,
  priority: Number
});

module.exports = mongoose.model("Task", taskSchema);
