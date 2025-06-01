import { TBooking } from "@/types/booking";

export const bookingConfirmationEmail = (booking: TBooking) => {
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
        <div class="header">📅 Booking Confirmation</div>

        <div class="section">
          <p><span class="label">Number of Session:</span> ${
            booking.number_of_session
          }</p>
          <p><span class="label">Type:</span> ${booking.booking_type}</p>
          <p><span class="label">Choose a Date:</span> ${new Date(
            booking.booking_date
          ).toLocaleDateString()}</p>
          <p><span class="label">Choose a Time Slot:</span> ${new Date(
            booking.booking_time
          ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
          <p><span class="label">Your Name:</span> ${booking.user.name}</p>
          <p><span class="label">Mobile:</span> ${booking.mobile}</p>
          <p><span class="label">District:</span> ${booking.district}</p>
          <p><span class="label">Age:</span> ${booking.user.age}</p>
          <p><span class="label">Gender:</span> ${booking.user.gender}</p>
          <p><span class="label">Profession:</span> ${
            booking.user.profession ?? "N/A"
          }</p>
          <p><span class="label">Institution:</span> ${
            booking.user.institution ?? "N/A"
          }</p>
          <p><span class="label">Email:</span> ${booking.email ?? "N/A"}</p>
        </div>

        <hr />

        <div class="section">
          <p><span class="label">Service:</span> ${
            booking.service.service_name
          }</p>
          <p><span class="label">Provider Name:</span> ${
            booking.service.service_provider_name
          }</p>
          <p><span class="label">Fee per Session:</span> ₹${
            booking.booking_amount.base_fee
          }</p>
          <p><span class="label">Total Amount:</span> ₹${
            booking.booking_amount.total
          }</p>
        </div>

        <div class="footer">
          You will receive further instructions shortly.<br/>
          Thank you for booking with us!<br/>
          © ${new Date().getFullYear()} Your Company Name
        </div>
      </div>
    </body>
  </html>
  `;
};
