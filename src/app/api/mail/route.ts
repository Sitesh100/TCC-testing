/* eslint-disable @typescript-eslint/no-explicit-any */
import { sendMail } from "@/services/mailer";
import { bookingConfirmationEmail } from "@/templates/bookingConfirmationEmail";
import { orgFormSubmissionEmail } from "@/templates/organizationalPage";
import { confusionFormSubmissionEmail } from "@/templates/confusion";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.json();

    const formType = formData.formType;
    const adminEmail = process.env.NEXT_PRIVATE_ADMIN_EMAIL!;

    switch (formType) {
      case "booking": {
        const html = bookingConfirmationEmail(formData);
        await sendMail(formData.email, "Your Booking is Confirmed", html);
        await sendMail(adminEmail, "📥 New Booking Received", html);
        break;
      }

      case "confusion": {
        const html = confusionFormSubmissionEmail(formData);
        if (formData.email) {
          await sendMail(formData.email, "We've Received Your Query", html);
        }
        await sendMail(adminEmail, "❓ New Customer Query Received", html);
        break;
      }

      case "organization": {
        const html = orgFormSubmissionEmail(formData);
        await sendMail(
          formData.work_email,
          "Thank You for Your Interest",
          html
        );
        await sendMail(adminEmail, "🏢 New Organization Inquiry", html);
        break;
      }

      default:
        return NextResponse.json(
          { error: "Invalid form type" },
          { status: 400 }
        );
    }

    return NextResponse.json({ message: "Email sent successfully" });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
