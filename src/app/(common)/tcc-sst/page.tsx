import React from 'react'
import alone from '@/../public/assets/never-alone.png'
import Image from 'next/image'
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { HowToContact } from '@/components/shareds/HowToContact';

const page = () => {
  const features = [
    {
      title: 'Immediate Support',
      description: 'Address pressing concerns in a single session',
      
    },
    {
      title: 'Solution-Oriented',
      description: 'Focus on problem-solving and actionable insights.',
      
    },
    {
      title: 'Online Convenience',
      description: 'Accessible from the comfort of your own space, ensuring flexibility and privacy.',
      
    },
    {
      title: 'Expert Supervision',
      description: 'Sessions are conducted by professional therapists and guided by senior psychologists to maintain high standards of care.',
      
    }
  ];

  const benefits = [
    'Affordable mental health solution',
    'Quick and efficient support without long-term commitment',
    'Perfect for immediate clarity or resolution on specific challenges',
    'Convenient online sessions that fit your schedule',
    'Professional guidance in just one focused session'
  ];

  return (
    <>
      {/* Hero section */}
      <div className="hero w-full h-[100vh] bg-[#FFF9DA] px-[8vw] text-center pt-40 relative ">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <h2 className="text-[36px] md:text-[54px] font-bold leading-tight mb-6 text-gray-800">
            You&apos;re never <br /> 
            <span>
              alone with us.
            </span>
          </h2>
          <p className="text-[18px] md:text-[20px] text-[#393939] max-w-3xl mx-auto mb-12 leading-[1.5vw]">
            At TCC, your mental well-being comes first—whether you seek personal healing, 
            professional growth, or a healthier workplace.
          </p>
          <div className="flex justify-center mt-16">
            <div className="bg-white/90 rounded-2xl shadow-xl overflow-hidden">
              <Image
                src={alone}
                width={700}
                height={500}
                alt="You're never alone with us"
                
              />
            </div>
          </div>
        </div>
      </div>

      {/* Single Session Therapy Section */}
      <div className="bg-white w-full pt-60 pb-20 px-[8vw]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h2 className="text-[36px] md:text-[54px] leading-tight font-bold mb-8 text-gray-800">
              Single Session <br /> Therapy (SST)
            </h2>
            <div className="space-y-6 text-[18px] text-gray-700 leading-relaxed">
              <p>
                At The Compassion Collaborative (TCC), we are excited to be the first in Bangladesh to introduce Single Session Therapy (SST); a globally recognized approach designed to provide impactful and effective support in just one session.
              </p>
              <p>
                Life doesn&apos;t wait, and neither should your mental health care. Single Session Therapy (SST) is a solution-focused, one-time therapy session designed to provide immediate support when you need it the most. Whether you&apos;re feeling overwhelmed, facing a difficult decision, or simply need a professional space to process your thoughts, our expert therapists are here to help.
              </p>
              <p>
                At The Compassion Collaborative (TCC), we believe that a single, well-structured session can bring clarity, relief, and a sense of direction. SST is built on the idea that change can begin in just one session, equipping you with practical tools, insights, and coping strategies to navigate life&apos;s challenges.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-amber-200 to-orange-200 rounded-3xl blur-2xl opacity-30"></div>
              <Image
                src="/assets/session.svg"
                width={500}
                height={500}
                alt="Single Session Therapy"
                className="relative z-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <section className="bg-[#FFD8F4] py-10 px-[184px] text-center">
        <div className="max-w-8xl mx-auto">

          <h2 className="text-[32px] md:text-[48px] font-bold mb-12">
            Key Features of SST
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white/80 w-[540px] h-[178px] backdrop-blur-sm px-[32px] py-[28px] rounded-2xl shadow-lg hover:shadow-xl border border-white  transition-all duration-300 hover:-translate-y-2"
              >
                
                <h3 className="text-2xl font-semibold mb-3 text-gray-800 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[20px] text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SST Section */}
      <section className="w-full py-20 px-[12vw] bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-[36px] md:text-[64px] font-bold text-black leading-tight mb-4">
              Why Choose <br />
              <span >
                SST?
              </span>
            </h2>
            
          </div>

          <div className="lg:w-1/2">
            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="text-white w-8 h-8"  />
                  </div>
                  <span className="text-[18px] md:text-[20px] text-gray-700 group-hover:text-gray-900 transition-colors">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonial/Quote Section */}
      <section className="bg-gradient-to-br from-[#b3ecff] to-[#80dfff] py-16 px-[8vw] text-center">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-center mb-8">
            <div >
              <Image 
                src="/assets/chat.svg"
                alt='chat'
                width={100}
                height={100}
              />
            </div>
          </div>
          <p className="text-[22px] md:text-[28px] font-semibold leading-relaxed text-black mb-4">
            &quot;Experience the transformative power of focused mental health care with SST — a first in Bangladesh, brought to you by The Compassion Collaborative.&quot;
          </p>
        
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 px-[8vw] bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[32px] md:text-[42px] font-bold text-black mb-4">
            Book Your Session Today
          </h2>
          <p className="text-[18px] text-gray-600 mb-12 max-w-2xl mx-auto">
            Take the first step towards better mental health with our convenient therapy options.
          </p>
          
          <div className="space-y-8">
            {/* Online Session */}
            <div className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl border-2 border-gray-100 hover:border-blue-200 transition-all duration-300">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                  <h3 className="text-[24px] font-semibold mb-2 text-gray-800  transition-colors">
                    Online Single Session Therapy
                  </h3>
                  <p className="text-[18px] text-gray-600">
                    Join from the comfort of your home
                  </p>
                </div>
                <button className="bg-black text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
                  BOOK NOW <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Walk-in Session */}
            <div className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl border-2 border-gray-100 hover:border-green-200 transition-all duration-300">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                  <h3 className="text-[24px] font-semibold mb-2 text-gray-800  transition-colors">
                    Walk-in Single Session Therapy
                  </h3>
                  <p className="text-[18px] text-gray-600">
                    No appointment needed - visit us at your convenience
                  </p>
                </div>
                <button className="bg-black text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
                  BOOK NOW <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Contact */}
      <HowToContact bgColor='#FFE5D8' />
    </>
  )
}

export default page