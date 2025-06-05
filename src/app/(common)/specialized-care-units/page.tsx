import care from "../../../../public/assets/care-unit.png";
import Image from "next/image";
import { HowToContact } from "@/components/shareds/HowToContact";

const page = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section with Gradient */}
      <div className="hero w-full bg-[#FFE0E0] px-4 relative">
        <section className="specialized-care mx-auto pt-16 md:pt-[220px] gap-8 pb-12 md:pb-20 max-w-[1260px] h-auto md:h-[600px] lg:h-[735px] flex flex-col-reverse lg:flex-row items-center justify-center">
          {/* Left Section */}
          <div className="left w-full lg:w-1/2 animate-fade-in-up order-2 lg:order-1 h-full flex items-center">
            <div className="max-w-[600px] mx-auto lg:mx-0 py-8 lg:py-0">
              <h1 className="text-[44px] lg:text-[60px] leading-tight font-bold mb-6 text-gray-900">
                Specialized Care Units
              </h1>
              <p className="text-lg md:text-[22px] text-gray-700 mb-8 leading-relaxed">
                Support that fits—personalized programs for your unique path to
                healing.
              </p>
              <div className="buttons flex flex-col sm:flex-row gap-4 flex-wrap">
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-400 w-full sm:w-[240px] px-6 py-4 h-[64px] flex items-center justify-center bg-white/50 backdrop-blur-sm text-gray-900 text-base md:text-lg font-bold rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Dementia Care Unit
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-400 bg-white/50 backdrop-blur-sm text-center font-bold text-gray-900 flex items-center justify-center w-full sm:w-[240px] h-[64px] px-6 py-4 text-base md:text-lg rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Systemic Family Therapy Unit
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-400 bg-white/50 backdrop-blur-sm font-bold text-center text-gray-900 text-base md:text-lg flex items-center justify-center w-full sm:w-[240px] h-[64px] px-6 py-4 rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Psychosis Caregiver Support Program
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="right w-full lg:w-1/2 animate-fade-in-right order-1 lg:order-2 h-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-full flex items-center">
              <Image
                src={care || "/placeholder.svg"}
                className="mx-auto lg:mr-0 h-auto w-full max-h-[500px] object-contain"
                width={600}
                height={500}
                priority
                alt="Care Center"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Dementia Care Unit Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8">
              Dementia Care Unit
            </h2>
            <p className="text-gray-700 text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto">
              At TCC, we provide compassionate, comprehensive support for
              individuals experiencing memory loss, confusion, difficulty with
              daily tasks, and personality changes. Our services include:
            </p>
          </div>

          {/* Service Cards with Gradients */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Neuropsychological Assessments */}
            <div className="group">
              <div className="bg-[#DCFFDA] p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">
                  Neuropsychological Assessments
                </h3>
                <p className="text-gray-800 text-center text-lg md:text-xl leading-relaxed">
                  To evaluate and understand cognitive functioning
                </p>
              </div>
            </div>

            {/* Therapeutic Support */}
            <div className="group">
              <div className="bg-[#FFDED8] p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">
                  Therapeutic Support
                </h3>
                <p className="text-gray-800 text-center text-lg md:text-xl leading-relaxed">
                  To help manage emotional and behavioral changes linked to
                  dementia
                </p>
              </div>
            </div>

            {/* Caregiver Guidance */}
            <div className="group md:col-span-2 lg:col-span-1">
              <div className="bg-[#FFE0F5] p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">
                  Caregiver Guidance
                </h3>
                <p className="text-gray-800 text-center text-lg md:text-xl leading-relaxed">
                  Offering families practical tools to provide compassionate
                  care while also addressing their own well-being and preventing
                  burnout
                </p>
              </div>
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-center">
            <p className="text-gray-700 text-xl md:text-xl leading-relaxed max-w-5xl mx-auto">
              Using evidence-based approaches, we aim to enhance quality of life
              and create a safe, supportive environment for both individuals and
              their families. You&apos;re not alone we&apos;re here for you.
            </p>
          </div>
        </div>
      </section>

      {/* Systemic Family Therapy Unit Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#CBF1FF] rounded-xl p-8 md:p-12 lg:p-16 shadow-lg">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 text-center leading-tight text-gray-900">
              Systemic Family Therapy Unit
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed text-center max-w-6xl mx-auto">
              TCC&apos;s Systemic Family Therapy Unit addresses challenges
              within family relationships, not just individuals. Led by expert
              therapists, each 90-120 minute session explores interaction
              patterns and generational dynamics. Families may work with a
              single therapist or opt for a team-based approach with reflective
              input. Drawing from structural, strategic, and narrative therapy,
              we tailor interventions to support lasting systemic change,
              improve relationships, and navigate issues like parent-child
              conflict, marital struggles, and life transitions.
            </p>
          </div>
        </div>
      </section>

      {/* Psychosis Caregiver Support Program */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Psychosis Caregiver Support Program – A Flagship Service of TCC
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-6xl mx-auto">
              At TCC, we offer a comprehensive program to support both
              individuals experiencing psychosis and their caregivers. Designed
              to reduce burnout and enhance care, the program includes:
            </p>
          </div>

          {/* Four Service Boxes with Gradients */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Caregiver Support & Education */}
            <div className="group">
              <div className="bg-[#DAF0FF] p-8 md:p-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Caregiver Support & Education
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Equipping families with practical skills to manage challenges
                  effectively.
                </p>
              </div>
            </div>

            {/* Psychiatric & Psychological Interventions */}
            <div className="group">
              <div className="bg-[#D8FFE4] p-8 md:p-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Psychiatric & Psychological Interventions
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Ensuring early diagnosis and personalized treatment plans.
                </p>
              </div>
            </div>

            {/* Case Management Approach */}
            <div className="group">
              <div className="bg-[#FAFFE0] p-8 md:p-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Case Management Approach
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Providing ongoing coordination and linking families to vital
                  resources.
                </p>
              </div>
            </div>

            {/* Multidisciplinary Collaboration */}
            <div className="group">
              <div className="bg-[#F9CDFF] p-8 md:p-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Multidisciplinary Collaboration
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Integrating psychiatrists, psychologists, occupational
                  therapists, and care managers for holistic care.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Statement */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-8 md:p-12 rounded-2xl shadow-lg">
              <p className="text-xl md:text-2xl text-gray-800 leading-relaxed max-w-5xl mx-auto font-medium">
                With a structured, team-based approach, we empower families,
                improve outcomes, and create a supportive environment where
                individuals with psychosis can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <HowToContact bgColor="linear-gradient(135deg, #E2DFFF 0%, #F0EDFF 50%, #D8D4FF 100%)" />
    </div>
  );
};

export default page;
