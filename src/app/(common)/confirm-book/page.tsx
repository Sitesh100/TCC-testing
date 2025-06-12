'use client';
import React from 'react';
import { ConfirmBookForm } from '@/components/modules/confirm-book/confirm-book-form';

const ConfirmBook = () => {


  return (
    <div>


      <div className="support-groups w-full bg-[#F1E0FF] pt-24 md:pt-[200px] pb-11 md:pb-[84px] flex flex-col items-center gap-8 relative overflow-hidden">
        <div className="relative z-10 text-center">
          <h2 className="md:text-[54px] text-[32px] font-bold  text-gray-800 animate-fade-in-up">
            Confirm your Booking
          </h2>
          <p
            className="md:text-[24px] text-[16px] text-gray-700 font-semibold text-center max-w-2xl mx-auto leading-tight animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Book a virtual session with any therapist from anywhere, or visit us
            in person.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full  px-[25px] md:px-[8vw] py-12">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <h3 className="md:text-[30px] text-[18px] font-semibold mb-8 text-center">
            Fill the form with correct information to confirm booking
          </h3>
          <ConfirmBookForm />
        </div>
      </div>
    </div>
  );
};

export default ConfirmBook;