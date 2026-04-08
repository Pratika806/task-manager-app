const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getUserTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const auth = require("../middleware/authMiddleware");

router.use(auth);

router.post("/", createTask);
router.get("/", getTasks);
router.get("/user/me", getUserTasks); 
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;