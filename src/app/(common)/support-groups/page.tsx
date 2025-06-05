import Image from 'next/image'
import support from '@/../public/assets/support.png'
import { HowToContact } from '@/components/shareds/HowToContact'
import { Check, CheckCircle } from 'lucide-react'
import { benefits } from '@/constants/supportGroups'

const SupportGroupsPage = () => {


  return (
    <div className="min-h-screen">
      {/* Support Groups Section */}
      <section className="support-groups w-full bg-[#EDF2F9] pb-7 md:pb-[50px] pt-24 md:pt-[200px]  ">
        {/* Text Content */}
        <div className='flex flex-col md:flex-row items-center gap-5 md:gap-10  max-w-full md:w-[1260px]  md:px-0 px-4 mx-auto '>
          <div className=" flex-1">
            <h3 className="text-3xl md:text-[54px] font-bold mb-5 md:mb-16  md:leading-16 text-black">
              Support Groups for <br /> Shared Healing
            </h3>
            <p className="text-sm md:text-xl text-secondary  md:leading-6">
              Our support groups provide a compassionate space where individuals facing similar challenges can connect, share experiences, and heal together. Whether coping with loss and grief, managing chronic mental illnesses, or processing the impact of gender-based violence, our groups offer a sense of belonging and mutual understanding. Guided by trained professionals, these sessions foster resilience through open dialogue, peer support, and practical coping strategies, empowering individuals on their journey toward healing.
            </p>
            <div className=" flex flex-row items-center mt-6 md:mt-10  gap-2.5 md:gap-6 ">
              <button className="border-[1px] rounded-[8px] w-full text-sm border-black md:text-lg font-bold md:leading-5 py-2 md:py-4 md:px-11  ">
                Peer-Led <br /> Support Groups
              </button>
              <button className="border-[1px] rounded-[8px] w-full text-sm border-black md:text-lg font-bold md:leading-5 py-2 md:py-4 md:px-11  ">
                Expert-Led <br />
                Support Groups
              </button>


            </div>
          </div>

          {/* Image */}
          <div className='flex-1  flex justify-end items-center'>
            <Image
              src={support}
              width={480}
              height={480}
              alt="Support Groups"

            />
          </div>
        </div>
      </section>

      {/* Peer-Led Support Section */}
      <section className="peer-led-support max-w-full w-[1260px]  md:px-0 px-4 mx-auto  bg-[#fff] my-12 md:my-[124px] text-center space-y-5 md:space-y-11">
        <h3 className="text-3xl md:text-[54px] font-bold text-black md:leading-16">
          Peer-Led <br /> Support Groups
        </h3>
        <p className="text-sm md:text-xl text-accent md:leading-6">
          Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
        </p>
        <div className="options flex flex-col md:flex-row justify-center gap-3 md:gap-[100px]">
          <div className="flex items-start gap-3 mt-6 ">
            <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <CheckCircle className="text-white w-8 h-8" />
            </div>
            <p className="text-sm md:text-[24px] text-left text-secondary font-semibold md:leading-7 max-w-sm">
              Support group for individuals living with Bipolar Disorder
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <CheckCircle className="text-white w-8 h-8" />
            </div>
            <p className="text-sm md:text-[24px] text-left text-secondary font-semibold md:leading-7 md:max-w-sm">
              Caregiver support group
            </p>
          </div>
        </div>
        <div className="criteria border inline-block border-black rounded-[8px] px-11 py-6 ">
          <p className="text-[16px] md:text-[24px] text-black font-bold">
            Participant Criteria: Above 18 years old
          </p>
        </div>
      </section>

      {/* Expert-Led Support Section */}
      <section className='bg-[#FFE3E3] py-8 md:py-16 '>
        <div className="  max-w-full w-[1260px]  md:px-0 px-4 mx-auto  text-center space-y-5 md:space-y-11 ">
          <h3 className="text-3xl md:text-[54px] font-bold text-black md:leading-16">
            Expert-Led <br /> Support Groups
          </h3>
          <p className="text-sm md:text-xl text-accent  md:leading-6">
            Guided by experienced mental health professionals, these groups provide structured support and expert advice. They are designed to help participants navigate specific issues, such as grief, anxiety, or stress, with evidence-based strategies and therapeutic insights.
          </p>
          <div className="options flex flex-col md:flex-row justify-center gap-3 md:gap-32">
            <div className="flex items-start gap-3 mt-6 ">
              <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="text-white w-8 h-8" />
              </div>
              <p className="text-sm md:text-[24px] text-left text-secondary font-semibold md:leading-7 md:max-w-sm">
                Support group for the individual`s experiencing grief and loss
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className=" rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="text-white w-8 h-8" />
              </div>
              <p className="text-sm md:text-[24px] text-left text-secondary font-semibold md:leading-7 md:max-w-sm">
                Support group for the individuals who survived gender based violence
              </p>
            </div>
          </div>
          <div className="criteria border inline-block border-black rounded-[8px] px-11 py-6 ">
            <p className="text-base md:text-[24px] text-black font-semibold">
              Participant Criteria: Above 18 years old
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}

      <div className='bg-[#FFF] mb-11 md:mb-28'>
        <div className="   rounded-lg max-w-full w-[1260px]  md:px-0 px-4 mx-auto pt-12  md:md:pt-[134px] flex flex-col md:flex-row items-start gap-5 md:gap-11 md:justify-between">
          <h2 className="text-3xl shrink-0 md:text-[44px] font-bold text-secondary md:leading-16">
            Why Join a <br />  <span className=" md:text-[64px] text-4xl">Support Group?</span>
          </h2>

          <ul className="md:space-y-4 space-y-2 ">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4 group">
                <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                  <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                </div>
                <span className="text-base md:text-3xl  md:leading-10 font-normal text-accent group-hover:text-gray-900 transition-colors">
                  {benefit}
                </span>
              </li>
            ))}


          </ul>
        </div>
      </div>
      {/* Choose Support Section */}
      <section className='bg-[#DED6FF]'>
        <div className="choose-support  max-w-full w-[1260px]  md:px-0 px-4 mx-auto  py-11 md:py-[120px] text-center ">
          <h3 className="text-2xl md:text-[34px] font-bold text-black md:leading-10 mb-5 md:mb-16">
            Choose between peer-led or expert-guided <br /> sessions based on your needs
          </h3>
          <p className="text-base md:text-[30px] text-black  md:leading-9">
            Whether you`re seeking comfort in shared experiences or professional <br /> guidance, our Support Groups offer a pathway to healing and growth.
          </p>
        </div>
      </section>

      {/* How to Contact Section */}
      <HowToContact bgColor="#FFFFFF" />
    </div>
  )
}

export default SupportGroupsPage