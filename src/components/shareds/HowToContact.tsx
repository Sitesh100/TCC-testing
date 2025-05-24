import Image from 'next/image';
import React from 'react';
import { MoveRight } from 'lucide-react';

export const HowToContact = ({ bgColor }) => {
  return (
    <div className="w-full py-12 px-[8vw]" style={{ backgroundColor: bgColor }}>
      <h2 className="text-[50px] font-bold text-center mb-4">How to Contact?</h2>
      <p className="text-center text-[19px] text-gray-700 mb-16 max-w-2xl mx-auto">
        Have questions or ready to book? We're here for you. No commitments, no pressure—just support when you need it. Reach out today.
      </p>
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-8">
        {/* Step 1 */}
        <div className="border border-gray-800 rounded-xl p-8 w-full md:w-[300px] h-[40vh] text-center flex flex-col justify-center items-center shadow-md">
          <div className="text-3xl mb-4">
             <Image
            src="/assets/world.png"
            alt='world'
            width={80}
            height={80}
            />
          </div>
          <h3 className="font-semibold mb-2">STEP-01</h3>
          <p className="text-gray-700 text-[20px] font-semibold">Visit our website to learn more about our services</p>
        </div>

        <div className="text-3xl hidden md:block"><MoveRight size={60}/></div>

        {/* Step 2 */}
        <div className="border border-gray-800 rounded-xl p-6 w-full md:w-[300px] h-[40vh] flex flex-col justify-center items-center text-center shadow-md">
          <div className="text-3xl mb-4">
            <Image
            src="/assets/calender.png"
            alt='calender'
            width={70}
            height={70}
            />
          </div>
          <h3 className="font-semibold mb-2">STEP-02</h3>
          <p className="text-gray-700 text-[20px] font-semibold">Book your preferred therapist online based on availability</p>
        </div>

        <div className="text-3xl hidden md:block"><MoveRight size={60}/></div>

        {/* Step 3 */}
        <div className="border border-gray-800 rounded-xl p-6 w-full md:w-[300px] h-[40vh] flex flex-col justify-center items-center text-center shadow-md">
          <div className="text-3xl mb-4"> <Image
            src="/assets/payment.png"
            alt='payment'
            width={80}
            height={80}
            /></div>
          <h3 className="font-semibold mb-2">STEP-03</h3>
          <p className="text-gray-700 text-[20px] font-semibold">Flexible payment options for your convenience</p>
        </div>
      </div>
    </div>
  );
};
