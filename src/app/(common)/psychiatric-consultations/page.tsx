import React from 'react';
import Image from 'next/image';
import constants from '@/../public/assets/consultant.png';
import { Check } from 'lucide-react';
import { HowToContact } from '@/components/shareds/HowToContact';

const PsychiatricConsultationPage = () => {

   const benefits = [
    "Skilled psychiatrists with years of expertise",
    "We prioritize understanding and respect",
    "Empathetic care in a safe, stigma-free space.",
    "Coordinated care for a more holistic experience"
  ];

  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <div className="bg-[#E6FFDA] md:h-[100vh] h-[90vh] md:px-[8vw] px-[14px] text-center pt-24 md:pt-44 relative ">
       
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-10 flex items-center justify-center flex-col mt-5">
            <h1 className="text-[44px] md:text-[54px] max-w-2xl font-bold mb-6 leading-tight">
              Compassionate Psychiatric Consultations
            </h1>
           
            <p className="text-[18px] md:text-[20px] text-gray-800 md:leading-[1.5vw] leading-[2.2vh] max-w-5xl mx-auto mb-6">
              At The Compassion Collaborative, we provide psychiatric consultations in a compassionate and non-judgmental environment.
              Understanding the stigma often associated with mental health in our culture, we focus on creating a safe space where you are heard and respected.
            </p>
            <p className="text-[18px] md:text-[20px] text-gray-800 md:leading-[1.5vw] leading-[2.2vh] max-w-5xl mx-auto">
              At The Compassion Collaborative (TCC), our experienced psychiatrists provide personalized, holistic care for individuals of all ages. Each 30-minute consultation includes a thorough assessment, open discussion, and collaborative treatment planning. Beyond medication, we focus on overall well-being to address both psychological and medical needs for optimal
            </p>
          </div>

          <div className="flex justify-center mt-6">
            <div className="relative">
              <Image
                src={constants}
                alt="Psychiatric Consultation"
                width={650}
                height={400}
                
              />
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="md:h-[100vh] h-[55vh] p-8 rounded-lg max-w-7xl mx-auto pt-40 md:pt-80 flex flex-col md:flex-row items-start md:justify-between">
      <h2 className="text-[34px] md:text-[54px] font-bold text-gray-900 mb-6 leading-[5vh] md:leading-[3.7vw]">
        Why Choose Our <br />
        <span className="text-gray-900 md:text-[74px] text-[54px]">Psychiatrists?</span>
      </h2>
      
      <div className="space-y-4 ">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-green-500 flex items-center md:mt-3 justify-center ">
              <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
            </div>
            <p className="text-gray-700  md:text-[34px] md:w-[500px] w-[300px] leading-[2vh] md:leading-[2.6vw]">
              {benefit}
            </p>
          </div>
        ))}
      </div>
    </div>


      {/* How to Contact */}
      <HowToContact bgColor='#CFF2FF' />
    </div>
  );
};

export default PsychiatricConsultationPage;