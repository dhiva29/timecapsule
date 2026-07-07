const Counter = require("../models/Counter");

const generateTimeCapsuleId = async () => {
  const counter = await Counter.findOneAndUpdate(
    { key: "timeCapsule-2026" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  const serial = String(counter.seq).padStart(4, "0");
  return `GAC-2026-${serial}`;
};

module.exports = generateTimeCapsuleId;
