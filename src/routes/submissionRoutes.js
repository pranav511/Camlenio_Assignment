const express = require("express");
const {
  submitAssignment,
  getStudentSubmissions,
  getAssignmentSubmissions,
  markReviewed
} = require("../controllers/submissionController");
const { auth, authorize } = require("../middlewares/auth");

const router = express.Router();

// Student submits + views own submissions
router.post("/", auth, authorize("student"), submitAssignment);
router.get("/me", auth, authorize("student"), getStudentSubmissions);

// Teacher views submissions + mark reviewed
router.get("/assignment/:assignmentId", auth, authorize("teacher"), getAssignmentSubmissions);
router.put("/review/:submissionId", auth, authorize("teacher"), markReviewed);

module.exports = router;
