const sanitizeHtml = require("sanitize-html");
const { createObjectCsvStringifier } = require("csv-writer");
const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");
const Student = require("../models/Student");
const DeliveryLog = require("../models/DeliveryLog");
const { sendGraduationMail, buildGraduationEmail } = require("../services/emailService");

const sanitizeText = (input) =>
  sanitizeHtml(input || "", {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();

const buildSearchQuery = ({ search, department, mailStatus }) => {
  const query = {};

  if (department) {
    query.department = department;
  }

  if (mailStatus === "sent") {
    query.isMailSent = true;
  }

  if (mailStatus === "pending") {
    query.isMailSent = false;
  }

  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [
      { name: regex },
      { registerNumber: regex },
      { department: regex },
      { email: regex },
      { timeCapsuleId: regex },
    ];
  }

  return query;
};

const getStats = async (req, res) => {
  const [totalLetters, pendingEmails, emailsSent, departmentsRaw] = await Promise.all([
    Student.countDocuments(),
    Student.countDocuments({ isMailSent: false }),
    Student.countDocuments({ isMailSent: true }),
    Student.aggregate([
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          department: "$_id",
          count: 1,
        },
      },
    ]),
  ]);

  res.json({
    totalLetters,
    pendingEmails,
    emailsSent,
    departments: departmentsRaw,
  });
};

const listStudents = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const search = sanitizeText(req.query.search || "");
  const department = sanitizeText(req.query.department || "");
  const mailStatus = sanitizeText(req.query.mailStatus || "");

  const query = buildSearchQuery({ search, department, mailStatus });

  const [items, total] = await Promise.all([
    Student.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Student.countDocuments(query),
  ]);

  res.json({
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
};

const getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id).lean();

  if (!student) {
    return res.status(404).json({ message: "Student record not found" });
  }

  return res.json(student);
};

const updateStudentEmail = async (req, res) => {
  const email = sanitizeText(req.body.email).toLowerCase();

  const existing = await Student.findOne({ email, _id: { $ne: req.params.id } }).lean();
  if (existing) {
    return res.status(409).json({ message: "Email is already used by another student" });
  }

  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        email,
      },
    },
    { new: true }
  ).lean();

  if (!updated) {
    return res.status(404).json({ message: "Student record not found" });
  }

  return res.json({ message: "Email updated", data: updated });
};

const sendOneLetter = async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student record not found" });
  }

  try {
    const info = await sendGraduationMail({
      to: student.email,
      name: student.name,
      letter: student.letter,
    });

    student.isMailSent = true;
    student.mailSentAt = new Date();
    await student.save();

    await DeliveryLog.create({
      student: student._id,
      to: student.email,
      status: "SUCCESS",
      messageId: info.messageId || "",
      sentAt: new Date(),
    });

    return res.json({ message: "Email sent successfully" });
  } catch (error) {
    await DeliveryLog.create({
      student: student._id,
      to: student.email,
      status: "FAILED",
      error: error.message,
      sentAt: new Date(),
    });

    return res.status(500).json({ message: `Email sending failed: ${error.message}` });
  }
};

const resendLetter = async (req, res) => {
  return sendOneLetter(req, res);
};

const sendAllPending = async (req, res) => {
  const pendingStudents = await Student.find({ isMailSent: false }).lean();
  let sent = 0;
  let failed = 0;

  for (const student of pendingStudents) {
    try {
      const info = await sendGraduationMail({
        to: student.email,
        name: student.name,
        letter: student.letter,
      });

      await Student.updateOne(
        { _id: student._id },
        { $set: { isMailSent: true, mailSentAt: new Date() } }
      );

      await DeliveryLog.create({
        student: student._id,
        to: student.email,
        status: "SUCCESS",
        messageId: info.messageId || "",
        sentAt: new Date(),
      });

      sent += 1;
    } catch (error) {
      await DeliveryLog.create({
        student: student._id,
        to: student.email,
        status: "FAILED",
        error: error.message,
        sentAt: new Date(),
      });
      failed += 1;
    }
  }

  return res.json({
    message: "Bulk email process completed",
    total: pendingStudents.length,
    sent,
    failed,
  });
};

const deleteStudent = async (req, res) => {
  const deleted = await Student.findByIdAndDelete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Student record not found" });
  }

  await DeliveryLog.deleteMany({ student: deleted._id });
  return res.json({ message: "Student record deleted" });
};

const getEmailPreview = async (req, res) => {
  const student = await Student.findById(req.params.id).lean();

  if (!student) {
    return res.status(404).json({ message: "Student record not found" });
  }

  const preview = buildGraduationEmail({
    name: student.name,
    letter: student.letter,
  });

  return res.json(preview);
};

const getDeliveryLogs = async (req, res) => {
  const logs = await DeliveryLog.find({ student: req.params.id })
    .sort({ sentAt: -1 })
    .lean();

  return res.json({ items: logs });
};

const exportCsv = async (req, res) => {
  const students = await Student.find({}).sort({ createdAt: -1 }).lean();

  const csvStringifier = createObjectCsvStringifier({
    header: [
      { id: "timeCapsuleId", title: "Time Capsule ID" },
      { id: "name", title: "Name" },
      { id: "registerNumber", title: "Register Number" },
      { id: "department", title: "Department" },
      { id: "email", title: "Email" },
      { id: "phone", title: "Phone" },
      { id: "isMailSent", title: "Mail Status" },
      { id: "createdAt", title: "Submitted On" },
    ],
  });

  const records = students.map((s) => ({
    ...s,
    isMailSent: s.isMailSent ? "Sent" : "Pending",
    createdAt: new Date(s.createdAt).toISOString(),
  }));

  const csv = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=letters-export.csv");
  return res.send(csv);
};

const exportExcel = async (req, res) => {
  const students = await Student.find({}).sort({ createdAt: -1 }).lean();
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Letters");

  sheet.columns = [
    { header: "Time Capsule ID", key: "timeCapsuleId", width: 18 },
    { header: "Name", key: "name", width: 28 },
    { header: "Register Number", key: "registerNumber", width: 20 },
    { header: "Department", key: "department", width: 24 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "Mail Status", key: "isMailSent", width: 12 },
    { header: "Submitted On", key: "createdAt", width: 24 },
  ];

  students.forEach((s) => {
    sheet.addRow({
      ...s,
      isMailSent: s.isMailSent ? "Sent" : "Pending",
      createdAt: new Date(s.createdAt).toISOString(),
    });
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader("Content-Disposition", "attachment; filename=letters-export.xlsx");

  await workbook.xlsx.write(res);
  return res.end();
};

const exportPdf = async (req, res) => {
  const students = await Student.find({}).sort({ createdAt: -1 }).lean();

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=letters-export.pdf");

  const doc = new PDFDocument({ size: "A4", margin: 40 });
  doc.pipe(res);

  doc.fontSize(18).text("Dear Future Me - Student Letters Export");
  doc.moveDown(0.5);
  doc.fontSize(11).text("Government Arts College | 7 July 2026");
  doc.moveDown();

  students.forEach((s, index) => {
    doc.fontSize(12).text(`${index + 1}. ${s.timeCapsuleId} - ${s.name}`);
    doc.fontSize(10).text(`Register Number: ${s.registerNumber}`);
    doc.fontSize(10).text(`Department: ${s.department}`);
    doc.fontSize(10).text(`Email: ${s.email}`);
    doc.fontSize(10).text(`Submitted On: ${new Date(s.createdAt).toISOString()}`);
    doc.fontSize(10).text(`Mail Status: ${s.isMailSent ? "Sent" : "Pending"}`);
    doc.moveDown(0.5);
  });

  doc.end();
};

module.exports = {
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
};
