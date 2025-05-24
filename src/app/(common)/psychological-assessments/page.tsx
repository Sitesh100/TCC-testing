import Image from 'next/image'
import React from 'react'
import assessment from '../../../../public/assets/assessments.png'
import { HowToContact } from '@/components/shareds/HowToContact';

const assessments = [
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

const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full h-screen bg-[#fabebe] px-[8vw] pt-[10vh]">
        <div className='w-full flex items-center justify-between'>
          <div className="left w-[600px] pt-[20vh]">
            <h2 className='md:text-[64px] text-[30px] font-semibold leading-[8vh]'>Psychological Assessments</h2>
            <p className='text-[22px] mt-8'>
              We provide psychological assessments for children and adults to offer objective insights into cognitive abilities, intelligence, emotions, and behaviors. Using reliable psychometric tools, we create precise formulations to guide personalized support and interventions, addressing neurodevelopmental concerns, intelligence testing, educational needs, or personal growth with a compassionate, professional approach.
            </p>
          </div>
          <div className="right w-[450px] h-[50vh] mt-10">
            <Image 
              src={assessment}
              width={500}
              height={500}
              alt='assessment'
            />
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className='w-full min-h-screen bg-white pt-20 px-[8vw] mb-[10vh]'>
        <h2 className='text-center text-[48px] font-bold mb-16'>
          Psychological & Behavioral Assessments
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-center -items-center">
          {assessments.map((item, index) => (
            <Card key={index} text={item.text} bgColor={item.bgColor} />
          ))}
        </div>
      </div>
      {/* How to Contact Section */}

<HowToContact bgColor="#eeffe8" />

    </div>
  );
};

export const Card = ({ text, bgColor }) => {
  return (
    <div
      className="p-6 rounded-xl text-black w-[250px] h-[200px] flex flex-col justify-between shadow-md"
      style={{ backgroundColor: bgColor }}
    >
      <p className="text-[19px] text-center justify-center font-medium">{text}</p>
      <button className="text-sm underline font-semibold">View More</button>
    </div>
  );
};

export default page;
  


