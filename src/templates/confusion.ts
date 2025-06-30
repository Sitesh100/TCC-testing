import { TConfusionFormValues } from "@/types/booking";

export const confusionFormSubmissionEmail = (values: TConfusionFormValues) => {
  return `
  <html>
    <head>
      <style>
        @media only screen and (max-width: 600px) {
          .container {
            padding: 10px !important;
          }
        }
        .container {
          font-family: Arial, sans-serif;
          max-width: 600px;
          margin: auto;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 10px;
          background: #f9f9f9;
        }
        .header {
          background-color: #facc15;
          padding: 15px 20px;
          border-radius: 10px 10px 0 0;
          font-weight: bold;
          font-size: 22px;
          text-align: center;
        }
        .section {
          padding: 15px 0;
        }
        .label {
          font-weight: bold;
          display: inline-block;
          width: 180px;
        }
        .problem-content {
          margin-top: 10px;
          padding: 15px;
          background: #fff;
          border: 1px solid #eee;
          border-radius: 5px;
        }
        .footer {
          font-size: 12px;
          color: #555;
          text-align: center;
          padding-top: 20px;
        }
        hr {
          margin: 20px 0;
          border: none;
          border-top: 1px solid #ccc;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">❓ New Query Submission</div>

        <div class="section">
          <p><span class="label">Name:</span> ${values.name}</p>
          <p><span class="label">Mobile:</span> ${values.mobile}</p>
          <p><span class="label">Problem:</span></p>
          <div class="problem-content">
            ${values.problem}
          </div>
        </div>

        <div class="footer">
          This query was submitted through the contact form.<br/>
          Please respond within 24 hours.<br/>
          © ${new Date().getFullYear()} Your Company Name
        </div>
      </div>
    </body>
  </html>
  `;
};