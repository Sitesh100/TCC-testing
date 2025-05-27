import { HowToContact } from '@/components/shareds/HowToContact'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full h-[100vh] bg-gradient-to-br from-[#9DC48F87] to-[#B8E6B8] px-[8vw] text-center pt-32 relative ">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-green-200/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          {/* <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-8">
            <span className="text-green-700 font-semibold">🌱 Workplace Wellness</span>
          </div> */}
          
          <h2 className="text-[36px] md:text-[58px] font-bold leading-tight mb-6 text-gray-800">
            Organizational<br />
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Wellbeing Services
            </span>
          </h2>
          
          <p className="text-[18px] md:text-[22px] text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed">
            TCC&apos;s Organizational Well-Being Services are designed to foster a healthier, more resilient workplace by 
            addressing mental health and emotional well-being at both individual and team levels. From crisis 
            intervention to leadership coaching, we provide a comprehensive suite of services designed to 
            offer tailored solutions to enhance workplace harmony and productivity.
          </p>
          
          <div className="flex justify-center mb-8">
            <div className="bg-white/90 rounded-2xl ">
              <Image
                src="/assets/never-alone.png"
                width={800}
                height={600}
                alt="You're never alone with us"
                
              />
            </div>
          </div>

          {/* Stats or highlights */}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-700">Employee Satisfaction</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-700">Organizations Served</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-700">Crisis Support</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Key Offerings */}
      <div className="bg-gray-50 pt-60 pb-20">
        <div className="text-center mb-16 px-[8vw]">
          {/* <div className="inline-block bg-blue-100 px-6 py-2 rounded-full mb-6">
            <span className="text-blue-700 font-semibold">Our Services</span>
          </div> */}
          <h3 className="text-[32px] md:text-[48px] font-bold text-gray-800 mb-6">
            Our Key Offerings
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-green-500 mx-auto rounded-full mb-8"></div>
        </div>
        
        <div className="px-[8vw]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
            {/* Capacity-Building Workshops */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-blue-600 transition-colors">
                Capacity-Building Workshops
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Customized workshops to help employees develop key skills including stress management, emotional intelligence, and conflict resolution techniques.
              </p>
              <div className="mt-6">
                <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>

            {/* Psychotherapy/Counselling Services */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-green-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">💬</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-green-600 transition-colors">
                Psychotherapy/Counselling Services
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Private, confidential therapy sessions to support employees in navigating both personal and work-related challenges.
              </p>
              <div className="mt-6">
                <button className="text-green-600 font-semibold hover:text-green-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>

            {/* Mental Health Awareness Campaigns */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-purple-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">📢</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-purple-600 transition-colors">
                Mental Health Awareness Campaigns
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Interactive campaigns and seminars aimed to break mental health stigma and foster a supportive workplace culture.
              </p>
              <div className="mt-6">
                <button className="text-purple-600 font-semibold hover:text-purple-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>

            {/* Crisis Intervention Programs */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-red-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🚨</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-red-600 transition-colors">
                Crisis Intervention Programs
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Immediate support services during critical incidents to help employees manage acute stress, grief, or trauma.
              </p>
              <div className="mt-6">
                <button className="text-red-600 font-semibold hover:text-red-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>

            {/* Leadership Coaching */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-yellow-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">👑</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-yellow-600 transition-colors">
                Leadership Coaching
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Personalized mental health coaching for managers and team leaders to foster resilience, improve interpersonal relationships, and lead with empathy.
              </p>
              <div className="mt-6">
                <button className="text-yellow-600 font-semibold hover:text-yellow-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>

            {/* Consultation & Support */}
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-indigo-200 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h4 className="font-bold text-[20px] mb-4 text-gray-800 group-hover:text-indigo-600 transition-colors">
                Consultation & Support
              </h4>
              <p className="text-[18px] text-gray-600 leading-relaxed">
                Expert guidance for HR and management in designing mental health policies and creating supportive practices tailored to organizational needs.
              </p>
              <div className="mt-6">
                <button className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          </div>

          {/* On-Site Mental Health Clinics - Featured */}
          <div className="max-w-4xl mx-auto">
            <div className="group bg-gradient-to-r from-blue-50 to-green-50 p-10 rounded-3xl shadow-xl hover:shadow-2xl border-2 border-blue-100 hover:border-blue-200 transition-all duration-300">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <span className="text-white text-3xl">🏥</span>
                </div>
                <div className="text-center md:text-left">
                  <h4 className="font-bold text-[24px] mb-4 text-gray-800 group-hover:text-cyan-600 transition-colors">
                    On-Site Mental Health Clinics
                  </h4>
                  <p className="text-[20px] text-gray-600 leading-relaxed mb-6">
                    Regular, periodic on-site therapy services, bringing mental health care directly to your workplace for better accessibility.
                  </p>
                  <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1">
                    Schedule Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits and Contact Form section */}
      <div className="w-full bg-gradient-to-br from-[#f5f3e7] to-[#f0ede0] px-[8vw] py-20">
        <div className="max-w-7xl mx-auto">
          {/* Benefits Section */}
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-200 to-green-200 rounded-3xl blur-2xl opacity-30"></div>
                <Image 
                  src='/assets/partner.svg'
                  alt='partner'
                  width={500}
                  height={500}
                  className="relative z-10"
                />
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="inline-block bg-green-100 px-6 py-2 rounded-full mb-6">
                <span className="text-green-700 font-semibold">Why Choose Us</span>
              </div>
              <h3 className="text-[28px] md:text-[48px] font-bold mb-8 leading-tight text-gray-800">
                Benefits of<br />
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Partnering with us
                </span>
              </h3>
              <div className="space-y-6">
                {[
                  "Enhanced employee well-being and job satisfaction",
                  "Boosted productivity and team dynamics", 
                  "Reduced absenteeism and employee turnover",
                  "Strengthened leadership with emotionally intelligent decision-making",
                  "A workplace culture that prioritizes mental health and resilience"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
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
      <div className="bg-white py-20">
        <div className="text-center px-[8vw] mb-16">
          <h3 className="text-[28px] md:text-[56px] leading-tight font-bold mb-6 text-gray-800">
            Your organization&apos;s success<br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              starts with its people.
            </span>
          </h3>
          <p className="text-[22px] text-gray-600 mb-8 max-w-2xl mx-auto">
            Let us be your partner in building a mentally healthier, more productive workplace.
          </p>
          
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-50 to-white p-10 border-2 border-gray-100 rounded-3xl shadow-2xl">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                  JOB TITLE
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    COMPANY NAME
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    NUMBER OF EMPLOYEES
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-left text-[14px] font-semibold text-gray-700 mb-3">
                    MOBILE NUMBER
                  </label>
                  <input
                    type="tel"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold py-5 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-lg"
              >
                SUBMIT REQUEST
              </button>
            </form>
          </div>
        </div>
      </div>
    
      <HowToContact bgColor='#FEE9FF'/>
    </div>
  )
}

export default page