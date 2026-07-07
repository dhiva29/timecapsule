const express = require("express");
const { body } = require("express-validator");
const { adminLogin } = require("../controllers/authController");
const { handleValidation } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/admin/login",
  [
    body("email").isEmail().withMessage("Valid admin email is required"),
    body("password").isLength({ min: 4 }).withMessage("Password is required"),
  ],
  handleValidation,
  adminLogin
);

module.exports = router;
