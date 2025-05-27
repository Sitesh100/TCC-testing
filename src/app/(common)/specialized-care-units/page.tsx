import care from "../../../../public/assets/care-unit.png"
import Image from "next/image"
import { HowToContact } from "@/components/shareds/HowToContact"

const page = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient */}
      <section className="specialized-care w-full bg-gradient-to-br from-[#FFE0E0] via-[#FFE8E8] to-[#FFD0D0] px-4 md:px-8 lg:px-[8vw] pt-20 md:pt-32 min-h-screen flex flex-col md:flex-row items-center gap-8 lg:gap-16">
        {/* Left Section */}
        <div className="left flex-1 text-center md:text-left max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-2xl leading-tight font-bold mb-6 text-gray-900">
            Specialized <span className="bg-gradient-to-r from-pink-400 to-pink-500 bg-clip-text text-transparent">Care Units</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mb-8 leading-relaxed">
            Support that fits—personalized programs for your unique path to healing.
          </p>
          <div className="buttons flex flex-col sm:flex-row max-w-2xl flex-wrap gap-4 items-center justify-center md:justify-start">
            <div className="group cursor-pointer">
              <div className="border-2 border-gray-400 bg-white/50 backdrop-blur-sm text-center text-gray-900 px-6 py-4 text-base md:text-lg rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 min-w-[250px]">
                Dementia Care Unit
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="border-2 border-gray-400 bg-white/50 backdrop-blur-sm text-center text-gray-900 px-6 py-4 text-base md:text-lg rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 min-w-[250px]">
                Systemic Family Therapy Unit
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="border-2 border-gray-400 bg-white/50 backdrop-blur-sm text-center text-gray-900 text-base md:text-lg px-6 py-4 rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-gray-50 hover:border-gray-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 min-w-[250px]">
                Psychosis Caregiver Support Program
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
      
          <div className="relative">
           
            <Image
              src={care || "/placeholder.svg"}
              width={500}
              height={500}
              alt="Care Center"
              
            />
         
        </div>
      </section>

      {/* Dementia Care Unit Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8">Dementia Care Unit</h2>
            <p className="text-gray-700 text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto">
              At TCC, we provide compassionate, comprehensive support for individuals experiencing memory loss,
              confusion, difficulty with daily tasks, and personality changes. Our services include:
            </p>
          </div>

          {/* Service Cards with Gradients */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Neuropsychological Assessments */}
            <div className="group">
              <div className="bg-gradient-to-br from-green-100 via-green-50 to-emerald-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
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
              <div className="bg-gradient-to-br from-orange-100 via-orange-50 to-amber-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">Therapeutic Support</h3>
                <p className="text-gray-800 text-center text-lg md:text-xl leading-relaxed">
                  To help manage emotional and behavioral changes linked to dementia
                </p>
              </div>
            </div>

            {/* Caregiver Guidance */}
            <div className="group md:col-span-2 lg:col-span-1">
              <div className="bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl md:text-3xl text-gray-900 text-center mb-6">Caregiver Guidance</h3>
                <p className="text-gray-800 text-center text-lg md:text-xl leading-relaxed">
                  Offering families practical tools to provide compassionate care while also addressing their own
                  well-being and preventing burnout
                </p>
              </div>
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-center">
            <p className="text-gray-700 text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto">
              Using evidence-based approaches, we aim to enhance quality of life and create a safe, supportive
              environment for both individuals and their families. You&apos;re not alone we&apos;re here for you.
            </p>
          </div>
        </div>
      </section>

      {/* Systemic Family Therapy Unit Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#CBF1FF] via-[#E0F8FF] to-[#B8ECFF] rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 text-center leading-tight text-gray-900">
              Systemic Family Therapy Unit
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed text-center max-w-6xl mx-auto">
              TCC&apos;s Systemic Family Therapy Unit addresses challenges within family relationships, not just individuals.
              Led by expert therapists, each 90-120 minute session explores interaction patterns and generational
              dynamics. Families may work with a single therapist or opt for a team-based approach with reflective
              input. Drawing from structural, strategic, and narrative therapy, we tailor interventions to support
              lasting systemic change, improve relationships, and navigate issues like parent-child conflict, marital
              struggles, and life transitions.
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
              At TCC, we offer a comprehensive program to support both individuals experiencing psychosis and their
              caregivers. Designed to reduce burnout and enhance care, the program includes:
            </p>
          </div>

          {/* Four Service Boxes with Gradients */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Caregiver Support & Education */}
            <div className="group">
              <div className="bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Caregiver Support & Education
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Equipping families with practical skills to manage challenges effectively.
                </p>
              </div>
            </div>

            {/* Psychiatric & Psychological Interventions */}
            <div className="group">
              <div className="bg-gradient-to-br from-green-100 via-green-50 to-emerald-100 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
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
              <div className="bg-gradient-to-br from-yellow-100 via-yellow-50 to-amber-100 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Case Management Approach
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Providing ongoing coordination and linking families to vital resources.
                </p>
              </div>
            </div>

            {/* Multidisciplinary Collaboration */}
            <div className="group">
              <div className="bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                  Multidisciplinary Collaboration
                </h3>
                <p className="text-gray-700 text-center text-lg md:text-xl leading-relaxed">
                  Integrating psychiatrists, psychologists, occupational therapists, and care managers for holistic
                  care.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Statement */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-8 md:p-12 rounded-2xl shadow-lg">
              <p className="text-xl md:text-2xl text-gray-800 leading-relaxed max-w-5xl mx-auto font-medium">
                With a structured, team-based approach, we empower families, improve outcomes, and create a supportive
                environment where individuals with psychosis can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <HowToContact bgColor="linear-gradient(135deg, #E2DFFF 0%, #F0EDFF 50%, #D8D4FF 100%)" />
    </div>
  )
}

export default page
