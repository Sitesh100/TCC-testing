'use client';
import React from 'react';
import { ConfusionForm } from '@/components/modules/confusion/confusion-form';
import { ConfusionFormValues } from '@/components/modules/confusion/confusion.validation';

const Confusion = () => {
   const handleSubmit = (values: ConfusionFormValues) => {
    console.log('Form submitted:', values);
  
  };

  return (
    <div>
      <div className="support-groups w-full bg-[#E5EEFF] pt-[8vh] md:px-[8vw] md:pt-[20vh] flex flex-col items-center gap-8 md:h-[400px] h-[230px]">
        <h2 className="md:text-[54px] text-[34px] font-bold mt-8 leading-tight">Need Help Choosing?</h2>
        <p className="md:text-[22px] text-[14px] text-gray-600 font-semibold -mt-8 text-center">
          Uncertain About the Right Consultation?<br /> We&apos;ll Guide You!
        </p>  
      </div>
      
      {/* Form Container */}
      <div className='px-5'>
        <div className="bg-white rounded-lg shadow-sm border border-gray-900 py-[74px] px-[16px] md:p-24 w-full max-w-4xl md:mx-auto mt-12 mb-20">
          <h3 className="text-[34px] font-bold text-center mb-6 max-w-xs md:max-w-2xl leading-tight">
            Fill up the information
          </h3>
          <ConfusionForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default Confusion;