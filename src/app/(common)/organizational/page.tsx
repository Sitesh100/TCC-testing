import { HowToContact } from "@/components/shareds/HowToContact";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full bg-[#9DC48F87] md:px-[8vw] px-[14px] text-center pt-24 md:pt-[200px]">
         <div className="relative z-10 max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <h2 className="text-4xl md:text-[54px] font-bold md:leading-16 mb-5 md:mb-10 text-secondary">
            Organizational
            <br />
            Wellbeing Services
          </h2>

         <p className="text-sm text-accent  md:text-xl md:max-w-3xl mx-auto mb-5 leading-tight md:mb-14 md:leading-6">
            TCC&apos;s Organizational Well-Being Services are designed to foster
            a healthier, more resilient workplace by addressing mental health
            and emotional well-being at both individual and team levels. From
            crisis intervention and employee counseling to capacity-building
            workshops and team-building sessions, we offer tailored solutions to
            enhance workplace harmony and productivity. By prioritizing mental
            well-being, organizations can create a supportive environment where
            employees thrive personally and professionally.
          </p>

          {/* <div className="flex justify-center mb-8"> */}
         <div className=" flex justify-center md:mt-16 -mb-[80px] rounded-[8px] overflow-hidden">
              <Image
                src="/assets/never-alone.png"
                 width={616}
              height={350}
                alt="You're never alone with us"
                  className='rounded-[8px] '
              />
            </div>
          {/* </div> */}
        </div>
      </div>

      {/* Key Offerings */}
      <div className="bg-gray-50 md:pt-44 pt-24 pb-20">
        <div className="text-center md:mb-16 md:px-[124px]">
          <h3 className="text-[44px] md:text-[54px] font-bold text-gray-800 mb-6">
            Our Key Offerings
          </h3>
        </div>

        <div className="px-[8vw]">
          <div className="grid grid-cols-1 md:grid-cols-2  gap-8 max-w-7xl mx-auto mb-12">
            {/* Capacity-Building Workshops */}
            <div className="group bg-white h-[160px]  md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors">
                Capacity-Building Workshops
              </h4>
              <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
                Customized workshops to help employees develop key skills
                including stress management, emotional intelligence, and
                conflict resolution techniques.
              </p>
            </div>

            {/* Psychotherapy/Counselling Services */}
            <div className="group bg-white h-[160px] md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
               <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors text-center" >
                Psychotherapy/ Counseling Services
              </h4>
                <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
               Private, confidential in-person therapy sessions to support employees in navigating both professional and personal challenges.
              </p>
            </div>

            {/* Mental Health Awareness Campaigns */}
            <div className="group bg-white h-[160px]  md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors text-center">
                Mental Health Awareness Campaigns
              </h4>
               <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
                Interactive programs and initiatives designed to break mental health stigma and foster a supportive workplace culture
              </p>
            </div>

            {/* Crisis Intervention Programs */}
            <div className="group bg-white h-[160px] md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
             <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors">
                Crisis Intervention Programs
              </h4>
              <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
            Immediate support services during critical incidents to help employees manage acute stress, grief, or trauma.
              </p>
            </div>

            {/* Leadership Coaching */}
           <div className="group bg-white h-[160px] md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors">
                Leadership Coaching
              </h4>
                <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
                Personalized mental health coaching for managers and team leaders to foster resilience, improve interpersonal relationships, and lead with empathy.
              </p>
            </div>

            {/* Consultation & Support */}
           <div className="group bg-white h-[160px] md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
             <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors">
              Consultation & Support
              </h4>
               <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
              Expert guidance for HR and management in designing mental health policies and creating supportive practices tailored to organizational needs.
              </p>
            </div>
          </div>

          {/* On-Site Mental Health Clinics - Featured */}
         <div className="group bg-white h-[160px] max-w-2xl mx-auto md:py-[22px] md:px-[54px] rounded-[8px] shadow-lg  border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-gray-800 transition-colors">
                On-Site Mental Health Clinics
              </h4>
                <p className="md:text-[20px] text-[16px] text-gray-600 leading-tight text-center">
               Regular or periodic on-site therapy services, bringing mental health care directly to your workplace for better accessibility.
              </p>
            </div>
        </div>
      </div>

      {/* Benefits and Contact Form section */}
      <div className="w-full bg-[#F5F5DC] px-[8vw] py-20">
        <div className="max-w-7xl mx-auto">
          {/* Benefits Section */}
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <Image
                  src="/assets/partner.svg"
                  alt="partner"
                  width={500}
                  height={500}
                  className="relative z-10"
                />
              </div>
            </div>

            <div className="lg:w-1/2">
              <h3 className="text-[28px] md:text-[48px] font-bold mb-8 leading-tight text-gray-800">
                Benefits of
                <br />
                Partnering with us
              </h3>
              <div className="space-y-6">
                {[
                  "Enhanced employee well-being and job satisfaction",
                  "Boosted productivity and team dynamics",
                  "Reduced absenteeism and employee turnover",
                  "Strengthened leadership with emotionally intelligent decision-making",
                  "A workplace culture that prioritizes mental health and resilience",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="text-white w-8 h-8" />
                    </div>
                    <p className="text-[20px] text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-white md:pt-20 pt-14 flex items-center justify-center flex-col">
        <div className="text-center px-2 md:px-[8vw] mb-16 ">
          <h3 className="text-[38px] md:text-[64px] leading-tight font-bold max-w-sm  md:max-w-4xl mb-6 text-gray-800">
            Your organization&apos;s success starts with its people.
          </h3>
          <p className="md:text-[24px] text-gray-600 mb-8 max-w-xl mx-auto">
            Let us be your partner in building a mentally healthier, more
            productive workplace.
          </p>

          <div className="max-w-3xl  mx-auto bg-gradient-to-br from-gray-50 to-white p-10 border-2 border-gray-100 rounded-[8px] shadow-xl">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                  JOB TITLE
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    COMPANY NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    NUMBER OF EMPLOYEES
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[18px] font-semibold text-gray-700 mb-3">
                    MOBILE NUMBER
                  </label>
                  <input
                    type="tel"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-300 to-orange-400 hover:from-yellow-500 hover:to-orange-400 text-black font-bold py-5 px-6 rounded-[8px] transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-lg"
              >
                SUBMIT REQUEST
              </button>
            </form>
          </div>
        </div>
      </div>

      <HowToContact bgColor="#FEE9FF" />
    </div>
  );
};

export default page;
