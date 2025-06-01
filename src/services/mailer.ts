import nodemailer from "nodemailer";

export const sendMail = async (to: string, subject: string, html: string) => {
  const transporter = nodemailer.createTransport({
    service: "gmail", // or use SMTP config for SendGrid/Mailgun etc.
    auth: {
      user: process.env.NEXT_PRIVATE_SMTP_USER!,
      pass: process.env.NEXT_PRIVATE_SMTP_PASS!,
    },
  });

  await transporter.sendMail({
    from: `"Your Brand Name" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};
