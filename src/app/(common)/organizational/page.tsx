import { HowToContact } from '@/components/shareds/HowToContact'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
        {/* Hero section */}
     <div className="hero w-full h-screen bg-[#9DC48F87] px-[8vw] text-center pt-40 ">
      <h2 className="text-[40px] md:text-[54px] font-bold leading-tight mb-4">
        Organizational<br />Wellbeing Services
      </h2>
      <p className="text-[18px] md:text-[20px] text-gray-700 max-w-6xl mx-auto mb-12">
         TCC's Organizational Well-Being Services are designed to foster a healthier, more resilient workplace by 
          addressing mental health and emotional well-being at both individual and team levels. From crisis 
          intervention to leadership coaching, we provide a comprehensive suite of services designed to 
          offer tailored solutions to enhance workplace harmony and productivity. By prioritizing mental well-being, 
          organizations can create a supportive environment where employees thrive personally and professionally.
      </p>
      <div className="flex justify-center">
        <Image
          src="/assets/never-alone.png"
          width={800}
          height={600}
          alt="You're never alone with us"
          className="rounded-lg w-full max-w-3xl h-auto"
        />
      </div>
    </div>

      {/* Key Offerings */}
      <div className="text-center mb-12 pt-[40vh]">
        <h3 className="text-[32px] md:text-[54px] font-semibold text-black mb-12">
          Our Key Offerings
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Capacity-Building Workshops */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700  hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Capacity-Building Workshops</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Customized workshops to help employees develop key skills including stress management, emotional intelligence, and conflict resolution techniques.
            </p>
          </div>

          {/* Psychotherapy/Counselling Services */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Psychotherapy/Counselling Services</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Private, confidential therapy sessions to support employees in navigating both personal and work-related challenges.
            </p>
          </div>

          {/* Mental Health Awareness Campaigns */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Mental Health Awareness Campaigns</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Interactive campaigns and seminars aimed to break mental health stigma and foster a supportive workplace culture.
            </p>
          </div>

          {/* Crisis Intervention Programs */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Crisis Intervention Programs</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Immediate support services during critical incidents to help employees manage acute stress, grief, or trauma.
            </p>
          </div>

          {/* Leadership Coaching */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Leadership Coaching</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Personalized mental health coaching for managers and team leaders to foster resilience, improve interpersonal relationships, and lead with empathy.
            </p>
          </div>

          {/* Consultation & Support */}
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">Consultation & Support</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Expert guidance for HR and management in designing mental health policies and creating supportive practices tailored to organizational needs.
            </p>
          </div>
        </div>

        {/* On-Site Mental Health Clinics */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-sm border h-[30vh] border-gray-700 hover:bg-[#DAF5FF] transition-all duration-200">
            <h4 className="font-bold text-[22px] mb-3 text-black">On-Site Mental Health Clinics</h4>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Regular, periodic on-site therapy services, bringing mental health care directly to your workplace for better accessibility.
            </p>
          </div>
        </div>
      </div>
   

    {/* Benefits and Contact Form section */}
    <div className="w-full bg-[#f5f3e7] px-[8vw] py-16">
      <div className="max-w-7xl mx-auto">
        {/* Benefits Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          <div className="lg:w-1/2 flex justify-center">
            <Image 
            src='/assets/partner.svg'
            alt='partner'
            width={450}
            height={450}
            />
          </div>
          
          <div className="lg:w-1/2">
            <h3 className="text-[28px] md:text-[54px] font-semibold mb-8 leading-[6.5vh] text-black">
              Benefits of<br />Partnering with us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-[24px] text-gray-800">Enhanced employee well-being and job satisfaction</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-[24px] text-gray-800">Boosted productivity and team dynamics</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-[24px] text-gray-800">Reduced absenteeism and employee turnover</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-[24px] text-gray-800">Strengthened leadership with emotionally intelligent decision-making</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-[24px] text-gray-800">A workplace culture that prioritizes mental health and resilience</p>
              </div>
            </div>
          </div>
        </div>
        </div></div>

        {/* Contact Form Section */}
        <div className="text-center bg-white mt-20 mb-20">
          <h3 className="text-[28px] md:text-[64px] leading-[9.5vh] font-bold mb-4 text-black">
            Your organization's success<br />starts with its people.
          </h3>
          <p className="text-[24px] text-gray-700 mb-8 max-w-xl mx-auto">
            Let us be your partner in building a mentally healthier, more productive workplace.
          </p>
          
          <div className="max-w-2xl mx-auto bg-white p-8 border-[1px] border-black rounded-lg shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                  JOB TITLE
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    COMPANY NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    NUMBERS OF EMPLOYEE
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-medium text-gray-700 mb-2">
                    MOBILE NUMBER
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-4 px-6 rounded-md transition-colors duration-200"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      
    
    <HowToContact bgColor='#FEE9FF'/>
    </div>
  )
}

export default page