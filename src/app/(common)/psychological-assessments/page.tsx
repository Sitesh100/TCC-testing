import Image from 'next/image'
import assessment from '../../../../public/assets/assessments.svg'
import { HowToContact } from '@/components/shareds/HowToContact';

import { assessments } from '@/constants/assessments';
import AssessmentsCard from '@/components/ui/core/TCC_Card/assessments-card';

const PsychologicalAssessment = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <div className="hero w-full bg-[#FFD2EE] px-4 md:px-[8vw] relative">
        <div className='flex flex-col-reverse lg:flex-row justify-between gap-6 md:gap-0 h-auto md:h-[600px] lg:h-[735px] pt-24 md:pt-[220px] pb-8 md:pb-[100px] max-w-full w-[1260px] mx-auto'>
          <div className="left w-full lg:w-[650px] animate-fade-in-up order-2 lg:order-1 ">
            <h2 className='text-3xl  md:text-[60px] font-bold leading-tight lg:leading-16 text-gray-900 animate-slide-in-left'>
              Psychological Assessments
            </h2>
           <p className='text-sm  md:text-lg lg:text-[21px] mt-4 lg:mt-16 text-gray-700 leading-tight animate-fade-in-up delay-300 max-w-4xl'>
              We provide psychological assessments for children and adults to offer objective insights into cognitive abilities, intelligence, emotions, and behaviors. Using reliable psychometric tools, we create precise formulations to guide personalized support and interventions, addressing neurodevelopmental concerns, intelligence testing, educational needs, or personal growth with a compassionate, professional approach.
            </p>
          </div>
          <div className="right w-full lg:w-[450px] h-auto lg:h-[20vh] order-1 lg:order-2 animate-slide-in">
            <div className="relative w-full h-full">
              <Image
                src={assessment}
                alt='assessment'
                 className="relative z-10 drop-shadow-2xl w-full h-auto"
                layout="responsive"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className='bg-gradient-to-b from-gray-50 to-white'>
        <div className='  pt-12 md:pt-[64px] mb-[134px] md:mb-64  max-w-full w-[1260px]  md:px-0 px-4 mx-auto'>
          <h2 className=' mb-[54px] md:mb-16  text-center text-3xl lg:text-[54px] md:leading-16  font-bold text-black animate-fade-in-up'>
            Psychological & <br /> Behavioral Assessments

          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6  justify-items-center md:px-0 px-6">
            {assessments.map((item, index) => (
              <AssessmentsCard key={index} text={item.text} bgColor={item.bgColor} index={index} />
            ))}
          </div>
        </div>

      </div>
      {/* How to Contact Section */}
      <HowToContact bgColor="#EEFFE8" />
    </div>
  );
};

export default PsychologicalAssessment;