import Image from 'next/image'
import React from 'react'
import assessment from '../../../../public/assets/assessments.png'
import { HowToContact } from '@/components/shareds/HowToContact';
import { Card } from '@/components/shareds/Card';

interface AssessmentItem {
  text: string;
  bgColor: string;
}

const assessments: AssessmentItem[] = [
  { text: "Children Developmental Assessment (Cognition, Language, Motor)", bgColor: "#FFF4D2" },
  { text: "Developmental Quotient (mostly used for global delay children)", bgColor: "#D6CCFF" },
  { text: "IQ Test", bgColor: "#E9FFDB" },
  { text: "Autism", bgColor: "#E7BFFF" },
  { text: "Learning Disability", bgColor: "#FFD6D6" },
  { text: "Adaptive Behavior Assessment", bgColor: "#DFFFD8" },
  { text: "ADHD", bgColor: "#E3EDFF" },
  { text: "Speech/Language Test", bgColor: "#FFF4D2" },
  { text: "Social-emotional Skill Test", bgColor: "#CFE5FF" }
];

const PsychologicalAssessment = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <div className="hero w-full min-h-screen bg-gradient-to-br from-[#fabebe] via-[#f5b8b8] to-[#f0b0b0] px-4 md:px-[8vw] pt-[10vh] relative">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-40 right-20 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className='w-full flex flex-col lg:flex-row items-center justify-between relative z-10'>
          <div className="left w-full lg:w-[600px] pt-8 lg:pt-[15vh] animate-fade-in-up">
            <div className="overflow-hidden">
              <h2 className='text-4xl md:text-5xl lg:text-[64px] font-bold leading-tight lg:leading-[8vh] text-gray-900 animate-slide-in-left'>
                Psychological 
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600">
                  Assessments
                </span>
              </h2>
            </div>
            <p className='text-lg md:text-xl lg:text-[22px] mt-6 lg:mt-8 text-gray-700 leading-relaxed animate-fade-in-up delay-300 max-w-2xl'>
              We provide psychological assessments for children and adults to offer objective insights into cognitive abilities, intelligence, emotions, and behaviors. Using reliable psychometric tools, we create precise formulations to guide personalized support and interventions, addressing neurodevelopmental concerns, intelligence testing, educational needs, or personal growth with a compassionate, professional approach.
            </p>
            
          </div>
          <div className="right w-full lg:w-[450px] h-[40vh] lg:h-[50vh] mt-10 lg:mt-0 animate-fade-in-right">
            <div className="relative w-full h-full hover:scale-105 transition-transform duration-500">
              <Image 
                src={assessment}
                width={500}
                height={500}
                alt='assessment'
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className='w-full min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20 px-4 md:px-[8vw] mb-[10vh]'>
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className='text-3xl md:text-4xl lg:text-[48px] font-bold mb-6 text-gray-900'>
            Psychological & 
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-600">
              Behavioral Assessments
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-700 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 justify-items-center max-w-7xl mx-auto">
          {assessments.map((item, index) => (
            <Card key={index} text={item.text} bgColor={item.bgColor} index={index} />
          ))}
        </div>
      </div>

      {/* How to Contact Section */}
      <HowToContact bgColor="#eeffe8" />
    </div>
  );
};

export default PsychologicalAssessment;