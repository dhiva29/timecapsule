const express = require("express");
const { body } = require("express-validator");
const { submitStudentLetter } = require("../controllers/studentController");
const { handleValidation } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/submit",
  [
    body("name").trim().isLength({ min: 3, max: 120 }).withMessage("Full name is required"),
    body("registerNumber")
      .trim()
      .isLength({ min: 3, max: 40 })
      .withMessage("Register number is required"),
    body("department")
      .isIn(["B.Sc Computer Science", "BCA"])
      .withMessage("Department is invalid"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone")
      .optional({ nullable: true, checkFalsy: true })
      .isLength({ min: 10, max: 20 })
      .withMessage("Phone number must be 10 to 20 characters"),
    body("letter").trim().isLength({ min: 30, max: 10000 }).withMessage("Letter is too short"),
  ],
  handleValidation,
  submitStudentLetter
);

module.exports = router;
