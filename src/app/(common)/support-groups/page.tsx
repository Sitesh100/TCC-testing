import Image from 'next/image'
import React from 'react'
import support from '@/../public/assets/support.png'
import { HowToContact } from '@/components/shareds/HowToContact'
import { CheckCircle, CheckCircle2 } from 'lucide-react'

const SupportGroupsPage = () => {

   const benefits = [
    'Build connections with individuals facing similar challenges',
    'Gain practical coping strategies and emotional support',
    'Benefit from a non-judgmental, compassionate environment',
    'Be a part of the greater community to foster your personal wellbeing',
    
  ];

  return (
    <div className="min-h-screen">
      {/* Support Groups Section */}
      <section className="support-groups w-full bg-[#EDF2F9] px-4 md:px-8 lg:px-[8vw] md:pb-0 pb-8 pt-28 md:pt-44 min-h-screen flex flex-col md:flex-row items-center gap-10 ">
        {/* Text Content */}
        <div className="text-content flex-1 space-y-6">
          <h3 className="text-[40px] md:text-[60px] font-bold md:max-w-2xl leading-tight text-black">
            Support Groups for Shared Healing
          </h3>
          <p className="text-[16px] md:text-[20px] text-black max-w-2xl leading-relaxed">
            Our support groups provide a compassionate space where individuals facing similar challenges can connect, share experiences, and heal together. Whether coping with loss and grief, managing chronic mental illnesses, or processing the impact of gender-based violence, our groups offer a sense of belonging and mutual understanding. Guided by trained professionals, these sessions foster resilience through open dialogue, peer support, and practical coping strategies, empowering individuals on their journey toward healing.
          </p>
          <div className="buttons flex gap-4">
            <button className="border-[1px] border-black py-[4px] px-[14px] md:py-[16px] md:px-[44px] text-gray-800 rounded-lg text-[18px] font-semibold hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all">
              Peer-Led Support Groups
            </button>
            <button className="border-[1px] border-black py-[4px] px-[14px] text-gray-800 md:py-[16px] md:px-[44px] rounded-lg text-[18px] font-semibold hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all ">
              Expert-Led Support Groups
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="image-content flex-1 max-w-lg">
          <Image
            src={support}
            width={480}
            height={480}
            alt="Support Groups"
        
          />
        </div>
      </section>

      {/* Peer-Led Support Section */}
      <section className="peer-led-support w-full bg-gradient-to-b from-[#FFFFFF] leading-tight to-[#F8FAFC] px-[8vw] py-[6vh] md:py-[12vh] text-center flex flex-col items-center justify-center space-y-8">
        <h3 className="text-[44px] md:text-[54px] font-bold text-black max-w-md">
          Peer-Led Support Groups
        </h3>
        <p className="text-[16px] md:text-[20px] text-gray-600 max-w-5xl mx-auto leading-relaxed">
          Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
        </p>
        <div className="options flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-start gap-3 mt-6 ">
             <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="text-white w-8 h-8"  />
                  </div>
            <p className="text-[16px] md:text-[24px] text-left text-gray-900 max-w-sm">
              Support group for individuals living with Bipolar Disorder
            </p>
          </div>
          <div className="flex items-center gap-3">
             <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="text-white w-8 h-8"  />
                  </div>
            <p className="text-[16px] md:text-[24px] text-gray-900">
              Caregiver support group
            </p>
          </div>
        </div>
        <div className="criteria border border-gray-900 rounded-lg px-6 py-3 shadow-sm">
          <p className="text-[16px] md:text-[20px] text-gray-900 font-semibold">
            Participant Criteria: Above 18 years old
          </p>
        </div>
      </section>

      {/* Expert-Led Support Section */}
      <section className="expert-led-support w-full bg-[#FFE3E3] px-[4.5vw] md:px-[8vw] md:py-[10vh] py-[3.5vh] text-center flex flex-col items-center justify-center space-y-8">
        <h3 className="text-[40px] md:text-[54px] leading-tight font-bold text-black max-w-md">
          Expert-Led Support Groups
        </h3>
        <p className="text-[16px] md:text-[20px] text-[#393939] max-w-5xl mx-auto leading-tight">
          Guided by experienced mental health professionals, these groups provide structured support and expert advice. They are designed to help participants navigate specific issues, such as grief, anxiety, or stress, with evidence-based strategies and therapeutic insights.
        </p>
        <div className="options flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-start gap-3">
             <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="text-white w-8 h-8"  />
                  </div>
            <p className="text-[16px] md:text-[20px] text-gray-950 max-w-xs text-left">
              Support group for individuals experiencing grief and loss
            </p>
          </div>
          <div className="flex items-start gap-3">
             <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="text-white w-8 h-8"  />
                  </div>
            <p className="text-[16px] md:text-[20px] text-gray-950 max-w-xs text-left">
              Support group for individuals who survived gender-based violence
            </p>
          </div>
        </div>
        <div className="criteria border border-gray-900 rounded-lg px-16 mt-2 py-4 shadow-sm">
          <p className="text-[16px] md:text-[24px] text-gray-950 font-semibold">
            Participant Criteria: Above 18 years old
          </p>
        </div>
      </section>

      {/* Why Join Section */}
      
      <section className="w-full md:py-32 py-16 md:px-[12vw] px-[4vw] bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-[34px] md:text-[58px] font-bold text-black leading-[5vh] md:leading-[3.8vw] md:mb-4">
              Why Join a  <br />
              <span className='md:text-[70px] text-[50px]'>
                Support Group?
              </span>
            </h2>
            
          </div>

          <div className="lg:w-1/2">
            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-4 group leading-tight">
                  <div className=" rounded-full bg-green-600 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="text-white w-8 h-8"  />
                  </div>
                  <span className="text-[24px] md:text-[34px] text-gray-950 leading-[3vh] md:leading-[2.5vw] group-hover:text-gray-900 transition-colors">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Choose Support Section */}
      <section className="choose-support w-full bg-[#DED6FF] px-[4vw] md:px-[8vw] py-[7vh] md:py-[15vh] text-center flex flex-col items-center justify-center space-y-6">
        <h3 className="text-[26px] md:text-[34px] font-bold text-gray-950 max-w-2xl leading-tight">
          Choose between peer-led or expert-guided sessions based on your needs
        </h3>
        <p className="text-[22px] md:text-[30px] text-gray-950 md:mt-6 md:max-w-5xl mx-auto leading-tight">
          Whether you’re seeking comfort in shared experiences or professional guidance, our Support Groups offer a pathway to healing and growth.
        </p>
      </section>

      {/* How to Contact Section */}
      <HowToContact bgColor="#FFFFFF" />
    </div>
  )
}

export default SupportGroupsPage