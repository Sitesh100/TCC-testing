import { TOrgForm } from "@/types/booking";
    
    
    export const orgFormSubmissionEmail = (values: TOrgForm) => {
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
          width: 200px;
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
        <div class="header">🏢 New Organization Inquiry</div>

        <div class="section">
          <p><span class="label">First Name:</span> ${values.first_name}</p>
          <p><span class="label">Last Name:</span> ${values.last_name}</p>
          <p><span class="label">Job Title:</span> ${values.job_title}</p>
          <p><span class="label">Company Name:</span> ${values.company_name}</p>
          <p><span class="label">Number of Employees:</span> ${values.number_of_employee}</p>
          <p><span class="label">Work Email:</span> ${values.work_email}</p>
          <p><span class="label">Mobile Number:</span> ${values.mobile_number}</p>
        </div>

        <div class="footer">
          This inquiry was submitted through the organization form.<br/>
          Please follow up with the potential client.<br/>
          © ${new Date().getFullYear()} Your Company Name
        </div>
      </div>
    </body>
  </html>
  `;
};