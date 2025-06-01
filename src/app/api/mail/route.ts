/* eslint-disable @typescript-eslint/no-explicit-any */
import { sendMail } from "@/services/mailer";
import { bookingConfirmationEmail } from "@/templates/bookingConfirmationEmail";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const booking = await req.json();
    console.log(booking);

    const html = bookingConfirmationEmail(booking);

    await sendMail(booking.email, "Your Booking is Confirmed", html);
    const adminEmail = process.env.NEXT_PRIVATE_ADMIN_EMAIL!;
    await sendMail(adminEmail, "📥 New Booking Received", html);

    return NextResponse.json({ message: "Email sent successfully" });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
