const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

router.get("/", async (req, res) => {
  const [total, completed, pending] = await Promise.all([
    Task.countDocuments({ user: req.user._id }),
    Task.countDocuments({ user: req.user._id, status: "Done" }),
    Task.countDocuments({ user: req.user._id, status: { $ne: "Done" } })
  ]);

  res.json({
    total,
    completed,
    pending,
    completionPercentage: total ? Math.round((completed / total) * 100) : 0
  });
});

module.exports = router;
