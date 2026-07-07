const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    registerNumber: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      index: true,
      maxlength: 40,
    },
    department: {
      type: String,
      enum: ["B.Sc Computer Science", "BCA"],
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      index: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
      maxlength: 20,
    },
    letter: {
      type: String,
      required: true,
      maxlength: 10000,
    },
    timeCapsuleId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    isMailSent: {
      type: Boolean,
      default: false,
      index: true,
    },
    mailSentAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

module.exports = mongoose.model("Student", studentSchema);
