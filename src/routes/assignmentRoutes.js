const express = require("express");
const {
  createAssignment,
  getAssignments,
  updateAssignment,
  deleteAssignment
} = require("../controllers/assignmentController");
const { auth, authorize } = require("../middlewares/auth");

const router = express.Router();

// 🔹 GET → Students + Teachers dono access kar sakte
router.get("/", auth, getAssignments);

// 🔹 Only Teacher can Create/Update/Delete
router.post("/", auth, authorize("teacher"), createAssignment);
router.put("/:id", auth, authorize("teacher"), updateAssignment);
router.delete("/:id", auth, authorize("teacher"), deleteAssignment);

module.exports = router;
