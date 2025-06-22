import Image from 'next/image'
import assessment from '../../../../public/assets/assessments/assessments.svg'
import { HowToContact } from '@/components/shareds/HowToContact';



import BehavioralAssessments from '@/components/modules/psychological-assessments/BehavioralAssessments';

const PsychologicalAssessment = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <div className="hero w-full bg-[#FFD2EE] px-4 md:px-0 relative">
        <div className='flex flex-col-reverse lg:flex-row justify-between gap-6 md:gap-0 pt-24 md:pt-[220px] pb-8 md:pb-[100px] max-w-full w-[1260px] mx-auto'>
          <div className="left w-full lg:w-[650px] animate-fade-in-up order-2 lg:order-1 ">
            <h2 className='text-3xl  md:text-[60px] font-bold leading-tight lg:leading-16 text-gray-900 animate-slide-in-left'>
              Psychological Assessments
            </h2>
            <p className='text-sm  md:text-lg lg:text-[21px] mt-4 lg:mt-16 text-gray-700 leading-tight animate-fade-in-up delay-300 max-w-4xl'>
              We provide psychological assessments for children and adults to offer objective insights into cognitive abilities, intelligence, emotions, and behaviors. Using reliable psychometric tools, we create precise formulations to guide personalized support and interventions, addressing neurodevelopmental concerns, intelligence testing, educational needs, or personal growth with a compassionate, professional approach.
            </p>
          </div>
          <div className="right md:w-[418px] w-[326px] h-[346px] flex items-center justify-center  md:h-[446px] order-1 lg:order-2 animate-slide-in">

            <Image
              src={assessment}
              alt='assessment'
              width={418}
              height={446}
              className="relative z-10 drop-shadow-2xl w-full "
              layout="responsive"
              priority
            />
          </div>
        </div>
      </div>

      <BehavioralAssessments />
      {/* How to Contact Section */}
      <HowToContact bgColor="#EEFFE8" />
    </div>
  );
};

export default PsychologicalAssessment;