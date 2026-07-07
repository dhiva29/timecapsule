const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

const buildGraduationEmail = ({ name, letter }) => {
  const subject = "Congratulations on Your Graduation! 🎓";
  const text = `Hi ${name},

Congratulations on your graduation!

A few years ago, during the alumni interaction session held on 7 July 2026 at the Government Arts College Computer Laboratory, you wrote a letter to your future self.

Today marks an important milestone in your journey.

Before you move on to the next chapter, here's a message from the person you were when everything began.

------------------------------------------------

${letter}

------------------------------------------------

No matter where life takes you from here, never stop learning, never stop growing, and never forget why you started.

We hope you've become proud of the person you're becoming.

With heartfelt wishes,

Dear Future Me
Government Arts College Time Capsule
An initiative by Dhivakar Rajaram`;

  return { subject, text };
};

const sendGraduationMail = async ({ to, name, letter }) => {
  const { subject, text } = buildGraduationEmail({ name, letter });

  const info = await transporter.sendMail({
    from: process.env.SMTP_EMAIL,
    to,
    subject,
    text,
  });

  return info;
};

module.exports = { sendGraduationMail, buildGraduationEmail };
