'use client';
import React, { useState } from 'react';

const ConfirmBook = () => {
  const [formData, setFormData] = useState({
    numberOfSessions: '',
    type: 'ONLINE',
    date: '',
    timeSlot: '',
    yourName: '',
    mobile: '',
    district: '',
    age: '',
    gender: '',
    profession: '',
    institution: '',
    email: '',
    service: '',
    providerName: '',
    feePerSession: '2300',
    promoCode: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div>
      <div className="support-groups w-full bg-[#F1E0FF] pt-[8vh] md:px-[8vw] md:pt-[20vh] flex flex-col items-center gap-8 md:h-[400px] h-[230px]">
        <h2 className="md:text-[54px] text-[34px] font-bold mt-8 leading-tight">Confirm your Booking</h2>
        <p className="md:text-[22px] text-[14px] text-gray-600 -mt-8 text-center px-2 md:w-[40vw]">
          Book Your Appointment Today and Step Into a Judgment-Free Space Where Your Well-Being Comes First.
        </p>
      </div>
      {/* Form Section */}
      <div className="w-full bg-gray-50 px-[8vw] py-12">
        <div className="max-w-4xl mx-auto">
          <h3 className="md:text-[30px] text-[18px] font-semibold mb-8 text-center">
            Fill the form with correct information to confirm booking
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-6 bg-[#f5ecfc] rounded-md px-6 py-10">
                {/* Number of Sessions */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    NUMBER OF SESSION
                  </label>
                  <input
                    type="text"
                    name="numberOfSessions"
                    placeholder="WRITE NUMBER OF SESSIONS"
                    value={formData.numberOfSessions}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    TYPE
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="ONLINE">ONLINE</option>
                    <option value="OFFLINE">OFFLINE</option>
                  </select>
                </div>

                {/* Choose a Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CHOOSE A DATE
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Choose a Time Slot */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CHOOSE A TIME SLOT
                  </label>
                  <select
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">ADD A TIME</option>
                    <option value="9:00-10:00">9:00 AM - 10:00 AM</option>
                    <option value="10:00-11:00">10:00 AM - 11:00 AM</option>
                    <option value="11:00-12:00">11:00 AM - 12:00 PM</option>
                    <option value="2:00-3:00">2:00 PM - 3:00 PM</option>
                    <option value="3:00-4:00">3:00 PM - 4:00 PM</option>
                    <option value="4:00-5:00">4:00 PM - 5:00 PM</option>
                  </select>
                </div>

                {/* Your Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    name="yourName"
                    placeholder="WRITE YOUR NAME"
                    value={formData.yourName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    MOBILE *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="WRITE PHONE NUMBER"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* District */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    DISTRICT *
                  </label>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">SELECT DISTRICT</option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                    <option value="Barisal">Barisal</option>
                    <option value="Rangpur">Rangpur</option>
                    <option value="Mymensingh">Mymensingh</option>
                  </select>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    AGE *
                  </label>
                  <input
                    type="number"
                    name="age"
                    placeholder="YOUR AGE"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    GENDER *
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">SELECT GENDER</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Profession */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PROFESSION (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    name="profession"
                    placeholder="ENTER YOUR PROFESSION"
                    value={formData.profession}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Institution */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    INSTITUTION (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    name="institution"
                    placeholder="ENTER YOUR INSTITUTION NAME"
                    value={formData.institution}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    EMAIL (OPTIONAL)
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="ENTER EMAIL ADDRESS"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="h-[57vh] bg-[#f5ecfc] rounded-md px-6 py-10">
                {/* Service */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    SERVICE
                  </label>
                  <input
                    type="text"
                    name="service"
                    placeholder="NAME"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Provider Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PROVIDER NAME
                  </label>
                  <input
                    type="text"
                    name="providerName"
                    placeholder="NAME"
                    value={formData.providerName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Fee Per Session */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    FEE PER SESSION
                  </label>
                  <input
                    type="text"
                    name="feePerSession"
                    value={formData.feePerSession}
                    onChange={handleInputChange}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-800 rounded-md bg-gray-100 focus:outline-none"
                  />
                </div>

                {/* Promo Code */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PROMO CODE
                  </label>
                  <input
                    type="text"
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Confirm Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                  >
                    CONFIRM BOOKING
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmBook;