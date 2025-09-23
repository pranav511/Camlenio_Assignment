const Assignment = require("../models/Assignment");

// Create new assignment (Teacher)
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    const assignment = new Assignment({
      title,
      description,
      dueDate,
      createdBy: req.user._id
    });
    await assignment.save();
    res.status(201).json({ message: "Assignment created", assignment });
  } catch (err) {
    console.error(err.message);

     if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }
    
    res.status(500).json({ message: "Server error" });
  }
};

// Get all assignments (Teacher)
exports.getAssignments = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { createdBy: req.user._id };
    if (status) filter.status = status;

    const assignments = await Assignment.find(filter).sort({ createdAt: -1 });
    res.json(assignments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update assignment (only if Draft)
exports.updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await Assignment.findById(id);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    if (assignment.status !== "Draft")
      return res.status(400).json({ message: "Only Draft assignments can be updated" });

    const { title, description, dueDate, status } = req.body;
    
    assignment.title = title || assignment.title;
    assignment.description = description || assignment.description;
    assignment.dueDate = dueDate || assignment.dueDate;
    if (status) assignment.status = status; 

    await assignment.save();
    res.json({ message: "Assignment updated", assignment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete assignment (only if Draft)
exports.deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await Assignment.findById(id);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    if (assignment.status !== "Draft")
      return res.status(400).json({ message: "Only Draft assignments can be deleted" });

    await assignment.deleteOne();
    res.json({ message: "Assignment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get assignments with filtering + pagination
exports.getAssignments = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = {};


    if (req.user.role === "teacher") {
      filter.createdBy = req.user._id;
      console.log(filter);
      if (status) filter.status = status;
     
    } else if (req.user.role === "student") {
      filter.status = "Published"; // students only see Published
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const assignments = await Assignment.find(filter)
      .sort({ dueDate: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Assignment.countDocuments(filter);

    res.json({
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      assignments
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
