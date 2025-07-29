import nodemailer from "nodemailer";

export const sendMail = async (to: string, subject: string, html: string) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    auth: {
      user: process.env.NEXT_PRIVATE_SMTP_USER,
      pass: process.env.NEXT_PRIVATE_SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"TCC - Team" <${process.env.NEXT_PRIVATE_SMTP_USER}>`,
    to,
    subject,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);
    return info;
  } catch (error) {
    console.error("❌ Email error:", error);
    throw error;
  }
};
