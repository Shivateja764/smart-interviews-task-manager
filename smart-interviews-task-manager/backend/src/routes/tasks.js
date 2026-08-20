const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

const allowedStatus = ["Todo", "In Progress", "Done"];
const allowedPriority = ["Low", "Medium", "High"];

function cleanTaskInput(body) {
  const input = {
    title: typeof body.title === "string" ? body.title.trim() : "",
    description: typeof body.description === "string" ? body.description.trim() : "",
    status: body.status,
    priority: body.priority,
    dueDate: body.dueDate || null
  };

  if (!input.title) throw Object.assign(new Error("Title is required"), { status: 400 });
  if (input.title.length > 150) throw Object.assign(new Error("Title is too long"), { status: 400 });
  if (input.status && !allowedStatus.includes(input.status)) {
    throw Object.assign(new Error("Invalid status"), { status: 400 });
  }
  if (input.priority && !allowedPriority.includes(input.priority)) {
    throw Object.assign(new Error("Invalid priority"), { status: 400 });
  }
  if (input.dueDate && Number.isNaN(new Date(input.dueDate).getTime())) {
    throw Object.assign(new Error("Invalid due date"), { status: 400 });
  }
  return input;
}

router.get("/", async (req, res) => {
  const {
    page = 1,
    limit = 8,
    status,
    priority,
    search = "",
    sort = "createdAt",
    order = "desc"
  } = req.query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 8, 1), 50);
  const filter = { user: req.user._id };

  if (allowedStatus.includes(status)) filter.status = status;
  if (allowedPriority.includes(priority)) filter.priority = priority;
  if (search.trim()) filter.title = { $regex: search.trim(), $options: "i" };

  const sortMap = {
    createdAt: "createdAt",
    dueDate: "dueDate",
    priority: "priority"
  };
  const sortField = sortMap[sort] || "createdAt";
  const sortOrder = order === "asc" ? 1 : -1;

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .sort({ [sortField]: sortOrder })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber)
      .lean(),
    Task.countDocuments(filter)
  ]);

  res.json({
    tasks,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      pages: Math.max(Math.ceil(total / limitNumber), 1)
    }
  });
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
});

router.post("/", async (req, res) => {
  const input = cleanTaskInput(req.body);
  const task = await Task.create({ ...input, user: req.user._id });
  res.status(201).json({ task });
});

router.put("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const input = cleanTaskInput(req.body);
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    input,
    { new: true, runValidators: true }
  );

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
});

router.patch("/:id/complete", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status: "Done" },
    { new: true }
  );

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
});

router.delete("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted successfully" });
});

module.exports = router;
