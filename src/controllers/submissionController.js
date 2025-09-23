const Submission = require("../models/Submission");
const Assignment = require("../models/Assignment");

// Student submits an answer
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, answer } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });
    if (assignment.status !== "Published")
      return res.status(400).json({ message: "Assignment not available for submission" });

    const existing = await Submission.findOne({
      assignment: assignmentId,
      student: req.user._id
    });
    if (existing) return res.status(400).json({ message: "You already submitted" });

    const submission = new Submission({
      assignment: assignmentId,
      student: req.user._id,
      answer
    });

    await submission.save();
    res.status(201).json({ message: "Submitted successfully", submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get student's own submissions
exports.getStudentSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ student: req.user._id })
      .populate("assignment", "title status dueDate")
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Teacher views submissions for an assignment
exports.getAssignmentSubmissions = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const submissions = await Submission.find({ assignment: assignmentId })
      .populate("student", "name email")
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Teacher marks submission as reviewed
exports.markReviewed = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const submission = await Submission.findById(submissionId);
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.reviewed = true;
    await submission.save();

    res.json({ message: "Submission marked as reviewed", submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};