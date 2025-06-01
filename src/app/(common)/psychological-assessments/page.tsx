import Image from 'next/image'
import React from 'react'
import assessment from '../../../../public/assets/assessments.svg'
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
      <div className="hero w-full bg-[#FFD2EE] px-4 md:px-[8vw] relative">
        <div className='flex flex-col-reverse lg:flex-row justify-between pt-24 md:pt-[220px] pb-12 md:pb-20 max-w-full w-[1260px] mx-auto'>
          <div className="left w-full lg:w-1/2 animate-fade-in-up order-2 lg:order-1 mt-8 lg:mt-0">
            <h2 className='text-[44px] lg:text-[54px] font-bold leading-tight lg:leading-16 text-gray-900 animate-slide-in-left'>
              Psychological Assessments
            </h2>
            <p className='text-base md:text-lg lg:text-[20px] mt-4 lg:mt-8 text-gray-700 leading-relaxed animate-fade-in-up delay-300 max-w-2xl'>
              We provide psychological assessments for children and adults to offer objective insights into cognitive abilities, intelligence, emotions, and behaviors. Using reliable psychometric tools, we create precise formulations to guide personalized support and interventions, addressing neurodevelopmental concerns, intelligence testing, educational needs, or personal growth with a compassionate, professional approach.
            </p>
          </div>
          <div className="right w-full lg:w-1/2 animate-fade-in-right order-1 lg:order-2">
            <div className="relative w-full h-full">
              <Image
                src={assessment}
                alt='assessment'
                className='mx-auto lg:ml-auto w-full h-auto max-w-[418px]'
                layout="responsive"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className='w-full  bg-gradient-to-b from-gray-50 to-white pt-[64px] px-4 md:px-[8vw] mb-[200px]'>
        <div className="flex items-center text-center justify-center mb-16 animate-fade-in-up">
          <h2 className='text-3xl md:text-4xl lg:text-[54px] w-[600px] font-bold text-gray-900'>
            Psychological & Behavioral Assessments

          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 justify-items-center max-w-7xl mx-auto">
          {assessments.map((item, index) => (
            <Card key={index} text={item.text} bgColor={item.bgColor} index={index} />
          ))}
        </div>
      </div>

      {/* How to Contact Section */}
      <HowToContact bgColor="#EEFFE8" />
    </div>
  );
};

export default PsychologicalAssessment;