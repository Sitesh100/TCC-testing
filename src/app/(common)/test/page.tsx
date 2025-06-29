"use client";
import { Button } from "@/components/ui/button";
import { TBooking } from "@/types/booking";

const TestPage = () => {
    const handleSendBooking = async () => {
        const booking: TBooking = {
            number_of_session: 2,
            booking_type: "online",
            booking_date: new Date(),
            booking_time: new Date(),
            user: {
                name: "Sourav Basak",
                age: 26,
                gender: "male",
                profession: "Software Developer",
                institution: "Sabhyasha Retail Tech Ltd"
            },
            mobile: "9876543210",
            district: "Kolkata",
            email: "sb07008@gmail.com",
            service: {
                service_name: "Therapy Session",
                service_provider_name: "Dr. John Doe"
            },
            booking_status: "pending", //default
            payment_status: "pending", //default
            booking_amount: {
                base_fee: 2300,
                discount: 0, 
                tax: 0,
                total: 4600
            },
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const res = await fetch("/api/mail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(booking)
        });

        const result = await res.json();
        if (res.ok) {
            alert("✅ Booking email sent!");
        } else {
            alert("❌ Failed to send: " + result.error);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 text-center">
            <h1 className="text-2xl font-bold mb-2">Test Email Page</h1>
            <p>This button will send a sample booking email to the user.</p>
            <Button className="mt-4" onClick={handleSendBooking}>
                Send Booking Email
            </Button>
        </div>
    );
};

export default TestPage;
