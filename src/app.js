const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

console.log("APP YÜKLENDİ");

const taskRoutes = require("./routers/tasks");
console.log("TASK ROUTES YÜKLENDİ");

app.use("/tasks", taskRoutes);

app.get("/health", (req, res) => {
  res.send("OK");
});

module.exports = app;
