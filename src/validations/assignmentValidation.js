const { body } = require("express-validator");

exports.createAssignmentValidation = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("dueDate").isISO8601().withMessage("Valid dueDate is required"),
];

exports.updateAssignmentValidation = [
  body("title").optional().notEmpty().withMessage("Title cannot be empty"),
  body("status")
    .optional()
    .isIn(["Draft", "Published", "Completed"])
    .withMessage("Invalid status"),
];
