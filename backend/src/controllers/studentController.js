const sanitizeHtml = require("sanitize-html");
const Student = require("../models/Student");
const generateTimeCapsuleId = require("../utils/generateTimeCapsuleId");

const sanitizeText = (input) =>
  sanitizeHtml(input || "", {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();

const submitStudentLetter = async (req, res) => {
  const name = sanitizeText(req.body.name);
  const registerNumber = sanitizeText(req.body.registerNumber).toUpperCase();
  const department = sanitizeText(req.body.department);
  const email = sanitizeText(req.body.email).toLowerCase();
  const phone = sanitizeText(req.body.phone || "");
  const letter = sanitizeText(req.body.letter);

  const duplicate = await Student.findOne({
    $or: [{ registerNumber }, { email }],
  }).lean();

  if (duplicate) {
    return res.status(409).json({
      message:
        duplicate.registerNumber === registerNumber
          ? "Register number already submitted"
          : "Email already submitted",
    });
  }

  const timeCapsuleId = await generateTimeCapsuleId();

  const student = await Student.create({
    name,
    registerNumber,
    department,
    email,
    phone,
    letter,
    timeCapsuleId,
  });

  return res.status(201).json({
    message: "Letter sealed successfully",
    data: {
      id: student._id,
      name: student.name,
      department: student.department,
      timeCapsuleId: student.timeCapsuleId,
      createdAt: student.createdAt,
    },
  });
};

module.exports = { submitStudentLetter };
