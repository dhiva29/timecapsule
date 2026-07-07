const express = require("express");
const { body } = require("express-validator");
const {
  getStats,
  listStudents,
  getStudentById,
  updateStudentEmail,
  sendOneLetter,
  resendLetter,
  sendAllPending,
  deleteStudent,
  getEmailPreview,
  getDeliveryLogs,
  exportCsv,
  exportExcel,
  exportPdf,
} = require("../controllers/adminController");
const { requireAdminAuth } = require("../middleware/auth");
const { handleValidation } = require("../middleware/validate");

const router = express.Router();

router.use(requireAdminAuth);

router.get("/stats", getStats);
router.get("/students", listStudents);
router.get("/students/:id", getStudentById);
router.patch(
  "/students/:id/email",
  [body("email").isEmail().withMessage("Valid email is required")],
  handleValidation,
  updateStudentEmail
);
router.post("/students/:id/send", sendOneLetter);
router.post("/students/:id/resend", resendLetter);
router.post("/students/send-all-pending", sendAllPending);
router.delete("/students/:id", deleteStudent);
router.get("/students/:id/email-preview", getEmailPreview);
router.get("/students/:id/logs", getDeliveryLogs);
router.get("/exports/csv", exportCsv);
router.get("/exports/excel", exportExcel);
router.get("/exports/pdf", exportPdf);

module.exports = router;
