"use client";
import { Button } from "@/components/ui/button";
import { TBooking ,TBookingType, TGender} from "@/types/booking";
import { useEffect, useState } from "react";
import { ConfirmBookFormValues } from "@/components/modules/confirm-book/confirmBook.validation";

const TestPage = () => {
    const [bookingData, setBookingData] = useState<ConfirmBookFormValues | null>(null);

    useEffect(() => {
        // Retrieve form data from sessionStorage
        const storedData = sessionStorage.getItem('bookingFormData');
        if (storedData) {
            setBookingData(JSON.parse(storedData));
        }
    }, []);

    // Helper function to extract numeric value from fee string
    const extractBaseFee = (feeString: string): number => {
        // Extract first number from strings like "2300-2500 Taka" or "8000 Taka"
        const match = feeString.match(/(\d+)/);
        return match ? parseInt(match[1]) : 2300;
    };

    // Helper function to parse time slot to Date
    const parseTimeSlot = (timeSlot: string, date: string): Date => {
        const [startTime] = timeSlot.split('-');
        const [hours, minutes] = startTime.split(':');
        const bookingDate = new Date(date);
        bookingDate.setHours(parseInt(hours), parseInt(minutes || '0'), 0, 0);
        return bookingDate;
    };

    const handleSendBooking = async () => {
        if (!bookingData) {
            alert("❌ No booking data found!");
            return;
        }

        const baseFee = extractBaseFee(bookingData.feePerSession);
        const numberOfSessions = parseInt(bookingData.numberOfSessions);
        const totalAmount = baseFee * numberOfSessions;
        

        const booking: TBooking = {
            number_of_session: numberOfSessions,
          booking_type: bookingData.type.toLowerCase() as TBookingType,

            booking_date: new Date(bookingData.date),
            booking_time: parseTimeSlot(bookingData.timeSlot, bookingData.date),
            user: {
                name: bookingData.yourName,
                age: parseInt(bookingData.age),
                gender: bookingData.gender.toLowerCase() as TGender,
                profession: bookingData.profession || "",
                institution: bookingData.institution || ""
            },
            mobile: bookingData.mobile,
            district: bookingData.district,
            email: bookingData.email || "",
            service: {
                service_name: bookingData.service,
                service_provider_name: bookingData.providerName
            },
            booking_status: "pending", // default
            payment_status: "pending", // default
            booking_amount: {
                base_fee: baseFee,
                discount: 0, 
                tax: 0,
                total: totalAmount
            },
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        console.log("Booking data to be sent:", booking);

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

    if (!bookingData) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 text-center">
                <h1 className="text-2xl font-bold mb-2">No Booking Data Found</h1>
                <p>Please fill out the booking form first.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full">
                <h1 className="text-2xl font-bold mb-4 text-center">Booking Summary</h1>
                
                {/* Display booking summary */}
                <div className="space-y-2 mb-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Name:</strong> {bookingData.yourName}</div>
                        <div><strong>Mobile:</strong> {bookingData.mobile}</div>
                        <div><strong>Email:</strong> {bookingData.email || 'Not provided'}</div>
                        <div><strong>District:</strong> {bookingData.district}</div>
                        <div><strong>Age:</strong> {bookingData.age}</div>
                        <div><strong>Gender:</strong> {bookingData.gender}</div>
                        <div><strong>Service:</strong> {bookingData.service}</div>
                        <div><strong>Provider:</strong> {bookingData.providerName}</div>
                        <div><strong>Sessions:</strong> {bookingData.numberOfSessions}</div>
                        <div><strong>Type:</strong> {bookingData.type}</div>
                        <div><strong>Date:</strong> {new Date(bookingData.date).toLocaleDateString()}</div>
                        <div><strong>Time:</strong> {bookingData.timeSlot}</div>
                        <div><strong>Fee:</strong> {bookingData.feePerSession}</div>
                        <div><strong>Total Amount:</strong> {extractBaseFee(bookingData.feePerSession) * parseInt(bookingData.numberOfSessions)} Taka</div>
                    </div>
                </div>

                <div className="text-center">
                    <p className="mb-4">This button will send a booking email to the user.</p>
                    <Button className="w-full" onClick={handleSendBooking}>
                        Send Booking Email
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default TestPage;