const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["Draft", "Published", "Completed"], default: "Draft" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

// Optional index for status and dueDate
//assignmentSchema.index({ status: 1, dueDate: 1 });

const Assignment = mongoose.model("Assignment", assignmentSchema);
module.exports = Assignment;