const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword || !process.env.JWT_SECRET) {
    return res.status(500).json({ message: "Admin auth env is not configured" });
  }

  if (email !== adminEmail) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  let isValid = false;
  if (adminPassword.startsWith("$2")) {
    isValid = await bcrypt.compare(password, adminPassword);
  } else {
    isValid = password === adminPassword;
  }

  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    {
      role: "admin",
      email: adminEmail,
    },
    process.env.JWT_SECRET,
    { expiresIn: "12h" }
  );

  return res.json({ token });
};

module.exports = { adminLogin };
