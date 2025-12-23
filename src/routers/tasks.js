const express = require("express");
const router = express.Router();

let tasks = [];
let nextId = 1;

router.get("/", (req, res) => {
  res.json(tasks);
});

router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title zorunlu" });
  }

  const newTask = {
    id: nextId++,
    title,
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

router.delete("/:id", (req, res) => {
  const taskId = Number(req.params.id);

  tasks = tasks.filter(task => task.id !== taskId);

  res.json({ message: "Task silindi" });
});

router.put("/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const { completed } = req.body;

  const task = tasks.find(task => task.id === taskId);

  if (!task) {
    return res.status(404).json({ message: "Task bulunamadı" });
  }

  task.completed = completed;

  res.json(task);
});

module.exports = router;
