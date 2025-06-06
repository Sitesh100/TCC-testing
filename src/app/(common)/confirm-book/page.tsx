'use client';
import React from 'react';
import { ConfirmBookForm } from '@/components/modules/confirm-book/confirm-book-form';
import { ConfirmBookFormValues } from '@/components/modules/confirm-book/confirmBook.validation';

const ConfirmBook = () => {
  const handleSubmit = (values: ConfirmBookFormValues) => {
    console.log('Form submitted:', values);
    
  };

  return (
    <div>
      <div className="support-groups w-full bg-[#F1E0FF] pt-[8vh] md:px-[8vw] md:pt-[20vh] flex flex-col items-center gap-8 md:h-[400px] h-[230px]">
        <h2 className="md:text-[54px] text-[34px] font-bold mt-8 leading-tight">Confirm your Booking</h2>
        <p className="md:text-[22px] text-[14px] text-gray-800 -mt-8 text-center px-2 md:w-[40vw]">
          Book Your Appointment Today and Step Into a Judgment-Free Space Where Your Well-Being Comes First.
        </p>
      </div>
      
      {/* Form Section */}
      <div className="w-full bg-gray-50 px-[25px] md:px-[8vw] py-12">
        <div className="max-w-6xl mx-auto">
          <h3 className="md:text-[30px] text-[18px] font-semibold mb-8 text-center">
            Fill the form with correct information to confirm booking
          </h3>
          <ConfirmBookForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default ConfirmBook;