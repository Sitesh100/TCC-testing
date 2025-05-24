import React from 'react';
import Image from 'next/image';
import constants from '@/../public/assets/consultant.png';
import { HowToContact } from '@/components/shareds/HowToContact';

const PsychiatricConsultationPage = () => {
  return (
    <div>

  
    <div className="bg-[#E6FFDA] text-black h-[100vh]  w-full px-[8vw] pt-[24vh] ">

      {/* Header Section */}
      <div className="text-center max-w-7xl mx-auto">
        <h1 className="text-[28px] md:text-[54px] font-bold mb-4">
          Compassionate Psychiatric <br className="hidden md:block" />
          Consultations
        </h1>
        <p className="text-[16px] md:text-[20px] text-gray-800 leading-relaxed mb-4">
          At The Compassion Collaborative, we provide psychiatric consultations in a compassionate and non-judgmental environment.
          Understanding the stigma often associated with mental health in our culture, we focus on creating a safe space where you are heard and respected.
        </p>
        <p className="text-[16px] md:text-[20px] text-gray-800 leading-relaxed">
          At The Compassion Collaborative (TCC), our experienced psychiatrists provide personalized, holistic care for individuals of all ages.
          Each <strong>30-minute</strong> consultation includes a thorough assessment, open discussion, and collaborative treatment planning.
          Beyond medication, we focus on overall well-being to address both psychological and medical needs for optimal care.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center mt-12 ">
        <Image
          src={constants}
          alt="Consultation"
          width={650}
          height={400}
          className="rounded-md shadow-md"
        />
      </div>
</div>
      {/* Why Choose Us */}
      <div className="mt-40 max-w-6xl h-[80vh] mx-auto px-2 bg-white pt-40 flex justify-between ">
        <h2 className="text-[24px] md:text-[44px] text-gray-700 font-semibold mb-10 leading-[7vh]">
          Why Choose Our <span className='md:text-[64px] text-black font-bold'>Psychiatrists?</span>
          
        </h2>

        <ul className="space-y-4 w-[50%] text-[16px] md:text-[30px]">
          <li className="flex items-start gap-3">
            <span className="text-green-600 text-[20px]">✔</span>
            Skilled psychiatrists with years of expertise
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 text-[20px]">✔</span>
            We prioritize understanding and respect
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 text-[20px]">✔</span>
            Empathetic care in a safe, stigma-free space.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 text-[20px]">✔</span>
            Coordinated care for a more holistic experience
          </li>
        </ul>
      </div>
{/* how to contact */}
<HowToContact bgColor='#CFF2FF'/>
    
      </div>
  );
};

export default PsychiatricConsultationPage;
