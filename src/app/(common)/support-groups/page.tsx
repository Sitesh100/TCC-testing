import Image from 'next/image'
import React from 'react'
import support from '@/../public/assets/support.png'
import { HowToContact } from '@/components/shareds/HowToContact'

const SupportGroupsPage = () => {
  return (
    <div className="min-h-screen">
      {/* Support Groups Section */}
      <section className="support-groups w-full bg-gradient-to-b from-[#EDF2F9] to-[#E0E8F0] px-[8vw] py-[12vh] flex flex-col md:flex-row items-center gap-10 pt-[20vh]">
        {/* Text Content */}
        <div className="text-content flex-1 space-y-6">
          <h3 className="text-[28px] md:text-[54px] font-bold max-w-xl leading-tight text-gray-800">
            Support Groups for <span className='bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent'>Shared Healing</span>
          </h3>
          <p className="text-[16px] md:text-[18px] text-gray-600 max-w-lg leading-relaxed">
            Our support groups provide a compassionate space where individuals facing similar challenges can connect, share experiences, and heal together. Whether coping with loss and grief, managing chronic mental illnesses, or processing the impact of gender-based violence, our groups offer a sense of belonging and mutual understanding. Guided by trained professionals, these sessions foster resilience through open dialogue, peer support, and practical coping strategies, empowering individuals on their journey toward healing.
          </p>
          <div className="buttons flex gap-4">
            <button className="border-none bg-gradient-to-r from-[#E0E8F0] to-[#D1DBE8] text-gray-800 px-6 py-3 rounded-lg text-[16px] font-semibold hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all focus:ring-2 focus:ring-gray-500">
              Peer-Led Support Groups
            </button>
            <button className="border-none bg-gradient-to-r from-[#E0E8F0] to-[#D1DBE8] text-gray-800 px-6 py-3 rounded-lg text-[16px] font-semibold hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all focus:ring-2 focus:ring-gray-500">
              Expert-Led Support Groups
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="image-content flex-1 max-w-lg">
          <Image
            src={support}
            width={500}
            height={500}
            alt="Support Groups"
        
          />
        </div>
      </section>

      {/* Peer-Led Support Section */}
      <section className="peer-led-support w-full bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFC] px-[8vw] py-[12vh] text-center flex flex-col items-center justify-center space-y-8">
        <h3 className="text-[28px] md:text-[48px] font-bold text-gray-800 max-w-md">
          Peer-Led Support Groups
        </h3>
        <p className="text-[16px] md:text-[18px] text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
        </p>
        <div className="options flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Support group for individuals living with Bipolar Disorder
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Caregiver support group
            </p>
          </div>
        </div>
        <div className="criteria border border-gray-300 rounded-lg px-6 py-3 bg-white shadow-sm">
          <p className="text-[16px] md:text-[20px] text-gray-600 font-semibold">
            Participant Criteria: Above 18 years old
          </p>
        </div>
      </section>

      {/* Expert-Led Support Section */}
      <section className="expert-led-support w-full bg-gradient-to-b from-[#FFE3E3] to-[#FFD1D1] px-[8vw] py-[12vh] text-center flex flex-col items-center justify-center space-y-8">
        <h3 className="text-[28px] md:text-[48px] font-bold text-gray-800 max-w-md">
          Expert-Led Support Groups
        </h3>
        <p className="text-[16px] md:text-[18px] text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Guided by experienced mental health professionals, these groups provide structured support and expert advice. They are designed to help participants navigate specific issues, such as grief, anxiety, or stress, with evidence-based strategies and therapeutic insights.
        </p>
        <div className="options flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Support group for individuals experiencing grief and loss
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Support group for individuals who survived gender-based violence
            </p>
          </div>
        </div>
        <div className="criteria border border-gray-300 rounded-lg px-6 py-3 bg-white shadow-sm">
          <p className="text-[16px] md:text-[20px] text-gray-600 font-semibold">
            Participant Criteria: Above 18 years old
          </p>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="why-join-support w-full bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFC] px-[8vw] py-[12vh] flex flex-col md:flex-row justify-between items-start gap-8">
        <h3 className="text-[28px] md:text-[44px] font-bold text-gray-800 w-full md:w-[40%]">
          Why Join a Support Group?
        </h3>
        <div className="benefits flex flex-col gap-4 w-full md:w-[50%]">
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Build connections with individuals facing similar challenges
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Gain practical coping strategies and emotional support
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Benefit from a non-judgmental, compassionate environment
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-green-500 text-[20px]">✔</span>
            <p className="text-[16px] md:text-[20px] text-gray-600">
              Be a part of the greater community to foster your personal wellbeing
            </p>
          </div>
        </div>
      </section>

      {/* Choose Support Section */}
      <section className="choose-support w-full bg-gradient-to-b from-[#DED6FF] to-[#D0C8FF] px-[8vw] py-[12vh] text-center flex flex-col items-center justify-center space-y-6">
        <h3 className="text-[28px] md:text-[36px] font-bold text-gray-800 max-w-2xl leading-tight">
          Choose between peer-led or expert-guided sessions based on your needs
        </h3>
        <p className="text-[16px] md:text-[20px] text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Whether you’re seeking comfort in shared experiences or professional guidance, our Support Groups offer a pathway to healing and growth.
        </p>
      </section>

      {/* How to Contact Section */}
      <HowToContact bgColor="#FFFFFF" />
    </div>
  )
}

export default SupportGroupsPage