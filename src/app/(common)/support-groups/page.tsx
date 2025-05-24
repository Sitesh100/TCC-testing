import Image from 'next/image'
import React from 'react'
import support from '@/../public/assets/support.png'
import { HowToContact } from '@/components/shareds/HowToContact'

const page = () => {
  return (
    <div>
        <div className="support-groups w-full bg-[#EDF2F9] px-[8vw] py-[10vh] flex flex-col md:flex-row items-center gap-8">
        {/* Text Content */}
        <div className="text-content flex-1">
          <h3 className="text-[28px] md:text-[32px] font-bold mb-4">
            Support Groups for Shared Healing
          </h3>
          <p className="text-[16px] md:text-[18px] text-gray-700 max-w-lg mb-6">
            Our support groups provide a compassionate space where individuals facing similar challenges can connect, share experiences, and heal together. Whether coping with loss and grief, managing chronic mental illnesses, or processing the impact of gender-based violence, our groups offer a sense of belonging and mutual understanding. Guided by trained professionals, these sessions foster resilience through open dialogue, peer support, and practical coping strategies, empowering individuals on their journey toward healing.
          </p>
          <div className="buttons flex gap-4">
            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition">
              Peer-Led Support Groups
            </button>
            <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition">
              Expert-Led Support Groups
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="image-content flex-1 flex justify-center">
          <Image
            src={support}
            width={400}
            height={400}
            alt="Support Groups"
            className="rounded-lg w-full max-w-sm h-auto"
          />
        </div>
      </div>
      {/* peer-led */}
      <div className="peer-led-support w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-center">
      {/* Heading */}
      <h3 className="text-[28px] md:text-[32px] font-bold mb-4">
        Peer-Led Support Groups
      </h3>

      {/* Description */}
      <p className="text-[16px] md:text-[18px] text-gray-700 max-w-2xl mx-auto mb-8">
        Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
      </p>

      {/* Support Group Options */}
      <div className="options flex flex-col md:flex-row justify-center gap-6 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-[20px]">✔</span>
          <p className="text-[16px] md:text-[18px] text-gray-700">
            Support group for the individuals living with Bipolar Disorder
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-[20px]">✔</span>
          <p className="text-[16px] md:text-[18px] text-gray-700">
            Care-giver support group
          </p>
        </div>
      </div>

      {/* Participant Criteria */}
      <div className="criteria border border-gray-300 rounded-md px-4 py-2 inline-block">
        <p className="text-[16px] md:text-[18px] text-gray-700">
          Participant Criteria: Above 18 years old
        </p>
      </div>
    </div>

    {/* peer-led */}
      <div className="peer-led-support w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-center">
      {/* Heading */}
      <h3 className="text-[28px] md:text-[32px] font-bold mb-4">
        Peer-Led Support Groups
      </h3>

      {/* Description */}
      <p className="text-[16px] md:text-[18px] text-gray-700 max-w-2xl mx-auto mb-8">
        Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
      </p>

      {/* Support Group Options */}
      <div className="options flex flex-col md:flex-row justify-center gap-6 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-[20px]">✔</span>
          <p className="text-[16px] md:text-[18px] text-gray-700">
            Support group for the individuals living with Bipolar Disorder
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-[20px]">✔</span>
          <p className="text-[16px] md:text-[18px] text-gray-700">
            Care-giver support group
          </p>
        </div>
      </div>

      {/* Participant Criteria */}
      <div className="criteria border border-gray-300 rounded-md px-4 py-2 inline-block">
        <p className="text-[16px] md:text-[18px] text-gray-700">
          Participant Criteria: Above 18 years old
        </p>
      </div>
    </div>
    
    {/* why join the group */}

<div className="why-join-support w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-left">
  <h3 className="text-[28px] md:text-[32px] font-bold mb-6">
    Why Join a Support Group?
  </h3>
  <div className="benefits flex flex-col gap-4">
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Build connections with individuals facing similar challenges
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Gain practical coping strategies and emotional support
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Benefit from a non-judgmental, compassionate environment
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Be a part of the greater community to foster your personal wellbeing
      </p>
    </div>
  </div>
</div>
{/* choose */}
<div className="choose-support w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-center">
  <h3 className="text-[28px] md:text-[32px] font-bold mb-4">
    Choose between peer-led or expert-guided sessions based on your needs.
  </h3>
  <p className="text-[16px] md:text-[18px] text-gray-700 max-w-2xl mx-auto">
    Whether you’re seeking comfort in shared experiences or professional guidance, our Support Groups offer a pathway to healing and growth.
  </p>
</div>
<HowToContact bgColor='#FFFFFF' />
    </div>
  )
}

export default page