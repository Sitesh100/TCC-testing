import nodemailer from "nodemailer";

export const sendMail = async (to: string, subject: string, html: string) => {
  const transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false, 
    auth: {
      user: 'tccbd.it@gmail.com',
      pass: 'BabkH1EGqzS9fxOY',
    },
  });

  await transporter.sendMail({
    from: `"Your Brand Name" <${process.env.NEXT_PRIVATE_SMTP_USER}>`,
    to,
    subject,
    html,
  });
};
