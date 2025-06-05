import Image from 'next/image'
import support from '@/../public/assets/support.png'
import { HowToContact } from '@/components/shareds/HowToContact'
import { CheckCircle, CheckCircle2 } from 'lucide-react'
import { benefits } from '@/constants/supportGroups'

const SupportGroupsPage = () => {
  return (
    <div className="min-h-screen bg-[#EDF2F9]">
      {/* Support Groups Section */}
      <section className="support-groups w-full bg-[#EDF2F9] px-4 md:px-8 lg:px-[6vw] pt-24 md:pt-[200px] pb-12 md:pb-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-16 max-w-[1440px] mx-auto">
        {/* Text Content */}
        <div className="w-full lg:w-[50vw] animate-fade-in-up order-2 lg:order-1">
          <h2 className='text-[41px] lg:text-[54px] max-w-xl font-bold leading-tight text-gray-900 mb-6'>
            Support Groups for Shared Healing
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl leading-tight mb-8">
            Our support groups provide a compassionate space where individuals facing similar challenges can connect, share experiences, and heal together. Whether coping with loss and grief, managing chronic mental illnesses, or processing the impact of gender-based violence, our groups offer a sense of belonging and mutual understanding. Guided by trained professionals, these sessions foster resilience through open dialogue, peer support, and practical coping strategies, empowering individuals on their journey toward healing.
          </p>
          <div className="buttons flex flex-row gap-4 flex-wrap">
            <button className="border border-black py-3 px-6 text-gray-800 rounded-lg text-base md:text-lg font-semibold hover:bg-gradient-to-r hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all w-full sm:w-auto">
              Peer-Led Support Groups
            </button>
            <button className="border border-black py-3 px-6 text-gray-800 rounded-lg text-base md:text-lg font-semibold hover:bg-gradient-to-r hover:from-[#D1DBE8] hover:to-[#C2CDE0] transition-all w-full sm:w-auto">
              Expert-Led Support Groups
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-[40vw] animate-fade-in-right order-1 lg:order-2 flex justify-center">
          <div className="relative w-full max-w-md">
            <Image
              src={support}
              width={500}
              height={500}
              alt="Support Groups"
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Peer-Led Support Section */}
      <section className="peer-led-support w-full bg-gradient-to-b from-white to-[#F8FAFC] px-4 md:px-[8vw] py-12 md:py-24 text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h3 className="text-[44px] max-w-xs md:max-w-2xl md:text-[54px] leading-14 font-bold text-black mb-6">
            Peer-Led Support Groups
          </h3>
          <p className="text-base md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Facilitated by individuals who have lived through similar challenges, these groups foster a sense of community and mutual understanding. Participants can gain valuable insights and coping strategies from others who truly understand their journey.
          </p>
          
          <div className="options flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-8">
            <div className="flex items-start gap-3 max-w-xs">
              <div className="rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <CheckCircle className="text-white w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-base md:text-xl text-left text-gray-900 font-semibold">
                Support group for individuals living with Bipolar Disorder
              </p>
            </div>
            <div className="flex items-start gap-3 max-w-xs">
              <div className="rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <CheckCircle className="text-white w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-base md:text-xl text-gray-900 text-left font-semibold">
                Caregiver support group
              </p>
            </div>
          </div>
          
          <div className="criteria border border-gray-900 rounded-lg px-6 py-3 shadow-sm inline-block">
            <p className="text-base md:text-xl text-gray-900 font-semibold">
              Participant Criteria: Above 18 years old
            </p>
          </div>
        </div>
      </section>

      {/* Expert-Led Support Section */}
      <section className="expert-led-support w-full bg-[#FFE3E3] px-4 md:px-[8vw] py-12 md:py-24 text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h3 className="text-3xl md:text-5xl font-bold text-black mb-6">
            Expert-Led <br/> Support Groups
          </h3>
          <p className="text-base md:text-xl text-[#393939] w-full md:max-w-5xl mx-auto leading-relaxed mb-8">
            Guided by experienced mental health professionals, these groups provide structured support and expert advice. They are designed to help participants navigate specific issues, such as grief, anxiety, or stress, with evidence-based strategies and therapeutic insights.
          </p>
          
          <div className="options flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-8">
            <div className="flex items-start gap-3 max-w-xs">
              <div className="rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="text-white w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-base md:text-xl text-gray-950 text-left">
                Support group for individuals experiencing grief and loss
              </p>
            </div>
            <div className="flex items-start gap-3 max-w-sm">
              <div className="rounded-full bg-green-600 flex-shrink-0 mt-1 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="text-white w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-base md:text-xl text-gray-950 text-left">
                Support group for individuals who survived gender-based violence
              </p>
            </div>
          </div>
          
          <div className="criteria border border-gray-900 rounded-lg px-6 py-3 md:px-16 md:py-4 shadow-sm inline-block">
            <p className="text-base md:text-xl text-gray-950 font-semibold">
              Participant Criteria: Above 18 years old
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="w-full py-12 md:py-24 px-4 md:px-[8vw] bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-8 md:gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl lg:text-[58px] font-bold text-black leading-tight mb-6">
              Why Join a <br />
              <span className="text-4xl md:text-6xl lg:text-[70px]">
                Support Group?
              </span>
            </h2>
          </div>

          <div className="lg:w-1/2">
            <ul className="space-y-4 md:space-y-6">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className="rounded-full bg-green-600 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mt-1">
                    <CheckCircle2 className="text-white w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <span className="text-xl md:text-2xl lg:text-3xl text-gray-950 leading-snug group-hover:text-gray-900 transition-colors">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Choose Support Section */}
      <section className="choose-support w-full bg-[#DED6FF] px-4 md:px-[8vw] py-12 md:py-24 text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-gray-950 mb-4 md:mb-6 leading-tight">
            Choose between peer-led or expert-guided sessions based on your needs
          </h3>
          <p className="text-2xl md:text-2xl text-gray-950 leading-tight max-w-4xl">
            Whether you&apos;re seeking comfort in shared experiences or professional guidance, our Support Groups offer a pathway to healing and growth.
          </p>
        </div>
      </section>

      {/* How to Contact Section */}
      <HowToContact bgColor="#FFFFFF" />
    </div>
  )
}

export default SupportGroupsPage