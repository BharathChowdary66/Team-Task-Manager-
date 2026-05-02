const Task = require("../models/Task");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      assignedTo: req.user.id
    });

    await task.save();
    res.send("Task created");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Get Tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    await Task.findByIdAndUpdate(req.params.id, req.body);
    res.send("Task updated");
  } catch (err) {
    res.status(500).send(err.message);
  }
};