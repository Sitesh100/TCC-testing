import Image from 'next/image';
import constants from '@/../public/assets/psychiatricConsultations/consultant.png';
import { Check } from 'lucide-react';
import { HowToContact } from '@/components/shareds/HowToContact';
import { benefits } from '@/constants/psychiatricConsultation';

const PsychiatricConsultationPage = () => {



  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <div className="bg-[#E6FFDA]  text-center pt-24 md:pt-[200px]  ">

        <div className="   max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="text-center mb-10 space-y-3 md:space-y-6 flex items-center justify-center flex-col ">
            <h1 className="text-3xl md:text-[54px]  font-bold md:leading-16">
              Compassionate Psychiatric <br /> Consultations
            </h1>

            <p className="text-sm md:text-xl text-secondary md:leading-6 max-w-5xl mx-auto ">
              At The Compassion Collaborative, we provide psychiatric consultations in a compassionate and non-judgmental environment.
              Understanding the stigma often associated with mental health in our culture, we focus on creating a safe space where you are heard and respected.
            </p>
            <p className="text-sm md:text-xl text-secondary md:leading-6 max-w-5xl mx-auto">
              At The Compassion Collaborative (TCC), our experienced psychiatrists provide personalized, holistic care for individuals of all ages. Each 30-minute consultation includes a thorough assessment, open discussion, and collaborative treatment planning. Beyond medication, we focus on overall well-being to address both psychological and medical needs for optimal

            </p>

          </div>

          <div className=" flex justify-center mt-8 md:mt-16 -mb-28 md:-mb-[220px] rounded-[8px] overflow-hidden">
            <Image
              src={constants}
              width={616}
              height={350}
              alt="You're never alone with us"
              className='rounded-[8px] '

            />
          </div>


        </div>
      </div>

      {/* Benefits Section */}
      <div className='bg-[#FFF] mb-16 md:mb-28'>
        <div className="   rounded-lg max-w-full w-[1260px]  md:px-0 px-4 mx-auto pt-40 md:pt-80 flex flex-col md:flex-row items-start gap-11 md:justify-between">
          <h2 className="text-3xl md:text-[44px] font-bold text-secondary  leading-[5vh] md:leading-16">
            Why Choose Our <br />
            <span className=" md:text-[64px] text-4xl">Psychiatrists?</span>
          </h2>

          <ul className="md:space-y-4 space-y-2 ">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4 group">
                <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                  <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                </div>
                <span className="text-base md:text-2xl leading-7 md:leading-10 font-normal text-accent group-hover:text-gray-900 transition-colors">
                  {benefit}
                </span>
              </li>
            ))}


          </ul>
        </div>
      </div>


      {/* How to Contact */}
      <HowToContact bgColor='#CFF2FF' />
    </div >
  );
};

export default PsychiatricConsultationPage;