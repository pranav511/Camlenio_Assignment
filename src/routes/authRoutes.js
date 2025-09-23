const express = require("express");
const { signup, login } = require("../controllers/authController");
const { signupValidation, loginValidation } = require("../validations/authValidation");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.post("/signup", signupValidation, validateRequest, signup);
router.post("/login", loginValidation, validateRequest, login);

module.exports = router;
