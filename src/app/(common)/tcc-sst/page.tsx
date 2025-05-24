import React from 'react'
import alone from '@/../public/assets/never-alone.png'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react';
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
  }];

  const benefits = [
  'Affordable',
  'Quick and efficient mental health support.',
  'Perfect for individuals seeking clarity or resolution on a specific challenge.',
  'Convenient online sessions that fit into your schedule.',
];

  return (
    <>
     {/* Hero section */}
     <div className="hero w-full h-screen bg-[#fff8db] px-[8vw] text-center pt-40 ">
      <h2 className="text-[40px] md:text-[54px] font-bold leading-tight mb-4">
        You’re never <br /> alone with us.
      </h2>
      <p className="text-[18px] md:text-[20px] text-gray-700 max-w-2xl mx-auto mb-12">
        At TCC, your mental well-being comes first—whether you seek personal healing, 
        professional growth, or a healthier workplace.
      </p>
      <div className="flex justify-center">
        <Image
          src={alone}
          width={800}
          height={600}
          alt="You're never alone with us"
          className="rounded-lg w-full max-w-3xl h-auto"
        />
      </div>
    </div>
    {/* single session */}
    <div className='bg-white p-6 w-full pt-60 pb-32'>
      <div className="w-full px-2 flex items-center flex-row-reverse">
                <div className="left w-[40vw] ml-10">
                  <Image
                    src="/assets/session.svg"
                    width={500}
                    height={500}
                    alt="tree"
                  />
                </div>
                <div className="right w-[55vw] ml-18">
                  <h2 className="text-[54px] w-[60%] leading-[4vw] font-semibold mb-14">
                    Single Session Therapy (SST)
                  </h2>
                  <p className="text-[20px] w-[90%]">
                    At The Compassion Collaborative (TCC), we are excited to be the first in Bangladesh to introduce Single Session Therapy (SST);  a globally recognized approach designed to provide impactful and effective support in just one session.
                  </p>
                   <p className="text-[20px] w-[90%]">
                    Life doesn’t wait, and neither should your mental health care. Single Session Therapy (SST) is a solution-focused, one-time therapy session designed to provide immediate support when you need it the most. Whether you're feeling overwhelmed, facing a difficult decision, or simply need a professional space to process your thoughts, our expert therapists are here to help.
                  </p>
                   <p className="text-[20px] w-[90%]">
                   At The Compassion Collaborative (TCC), we believe that a single, well-structured session can bring clarity, relief, and a sense of direction. SST is built on the idea that change can begin in just one session, equipping you with practical tools, insights, and coping strategies to navigate life’s challenges.
                  </p>
                </div>
              </div>
    </div>
    {/* key feature */}
     <section className="bg-[#fdd8f7] py-[8vh] px-[6vw] text-center">
      <h2 className="text-[32px] md:text-[54px] font-semibold text-black mb-12">
        Key Features of SST
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-black rounded-lg p-6 h-[25vh] w-[40vw] flex items-center justify-center flex-col bg-transparent bg-opacity-10 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-xl text-gray-800 w-[75%]">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
    {/* why choose sst */}
    <section className="w-full py-[14vh] px-[12vw] bg-white flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Heading */}
      <div className="w-[50%]">
        <h2 className="text-[36px] md:text-[64px] font-bold text-black leading-tight">
          Why Choose <br /> SST?
        </h2>
      </div>

      {/* Right Benefit List */}
      <ul className="space-y-6 text-[24px] text-black ml-10">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start  gap-3">
            <CheckCircle2 className="text-green-600 mt-1" size={22} />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </section>
    {/* Top Blue Section */}
      <section className="bg-[#b3ecff] text-center py-[8vh] px-6">
        <div className="flex justify-center mb-6">
          
            {/* Dots (like the chat icon in the design) */}
            <div className="mb-5">
             <Image 
             src="/assets/chat.svg"
             alt='chat'
             width={100}
             height={100}
             />
            </div>
     
        </div>
        <p className="text-[18px] md:text-[32px] font-semibold leading-relaxed max-w-6xl mx-auto text-black">
          Experience the transformative power of focused mental health care with SST — a first in Bangladesh, brought to you by The Compassion Collaborative.
        </p>
      </section>

      {/* Booking Section */}
      <section className="py-[6vh] px-[6vw] bg-white text-black">
        <h2 className="text-center text-[24px] md:text-[34px] font-bold mb-8">
          Book Single <br /> Session Therapy
        </h2>

        <div className="space-y-8 max-w-7xl mx-auto ">
          {/* Online Session */}
          <div className="border-t border-black pt-6 flex justify-between items-center gap-4 px-20">
            <div>
              <h3 className="font-semibold text-[24px] leading-snug">
                Online Single <br /> Session Therapy
              </h3>
              <p className="mt-1 text-[20px] text-gray-700">
                Join at the comfort to your home
              </p>
            </div>
            <button className="border border-black px-5 py-2 rounded hover:bg-black hover:text-white transition">
              BOOK NOW
            </button>
          </div>

          {/* Walk-in Session */}
          <div className="border-t border-black pt-6 flex justify-between items-center gap-4 px-20">
            <div>
              <h3 className="font-semibold text-[24px] leading-snug">
                Walk-in Single <br /> Session Therapy
              </h3>
              <p className="mt-1 text-[20px] text-gray-700">
                <strong>No appointment?</strong> No problem!<br />
                Simply walk in or schedule a session at your convenience
              </p>
            </div>
            <button className="border border-black px-5 py-2 rounded hover:bg-black hover:text-white transition">
              BOOK NOW
            </button>
          </div>
        </div>
      </section>
{/* how to contact */}
<HowToContact bgColor='#FFE5D8' />
      </>
  )
}


export default page;
