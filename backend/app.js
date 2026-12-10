const express = require("express");

const cors = require("cors");

const app = express();

app.use(express.json());

app.use(cors());

const PORT = 3000;

const taskRoutes = require("./routes/taskRoutes");

app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management API");
});

app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
