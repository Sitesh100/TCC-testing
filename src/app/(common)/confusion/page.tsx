'use client';

import React, { useState } from 'react';

const Confusion = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    problem: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div >
      <div className="support-groups w-full bg-[#E5EEFF] pt-[8vh] md:px-[8vw] md:pt-[20vh] flex flex-col items-center gap-8 md:h-[400px] h-[230px]">
        <h2 className="md:text-[54px] text-[34px] font-bold mt-8 leading-tight">Need Help Choosing?</h2>
        <p className="md:text-[22px] text-[14px] text-gray-600 font-semibold -mt-8 text-center">
          Uncertain About the Right Consultation?<br /> We’ll Guide You!
        </p>
      </div>
      {/* Form Container */}
      <div className='px-5'>
      <div className="bg-white rounded-lg shadow-sm border border-gray-900 py-[74px] px-[16px] md:p-24 w-full max-w-4xl md:mx-auto mt-12 mb-20 ">
        <h3 className="text-[34px] font-bold text-center mb-6 max-w-xs md:max-w-2xl leading-tight">Fill up the information</h3>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-xl font-semibold text-gray-700 mb-2 uppercase">
                WRITE YOUR NAME
              </label>
              <input
                type="text"
                name="name"
                placeholder="NAME"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
              />
            </div>

            {/* Mobile Field */}
            <div>
              <label className="block text-xl font-semibold text-gray-700 mb-2 uppercase">
                YOUR PHONE NUMBER
              </label>
              <input
                type="tel"
                name="mobile"
                placeholder="MOBILE"
                value={formData.mobile}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
              />
            </div>

            {/* Problem Field */}
            <div>
              <label className="block text-xl font-semibold text-gray-700 mb-2 uppercase">
                YOUR PROBLEM
              </label>
              <textarea
                name="problem"
                placeholder="DESCRIBE YOUR ISSUE"
                value={formData.problem}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 uppercase"
            >
              SUBMIT QUERY
            </button>
          </div>
        </form>
      </div>
      </div>
    </div>
  );
};

export default Confusion;