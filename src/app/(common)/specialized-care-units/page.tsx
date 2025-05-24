import React from 'react'
import care from "../../../../public/assets/care-unit.png";
import Image from 'next/image';
import { HowToContact } from '@/components/shareds/HowToContact';

const page = () => {
  return (
    <div>
        <div className="specialized-care w-full bg-[#FFE0E0] px-[8vw] pt-[20vh] flex flex-col md:flex-row items-center gap-8">
  {/* Left Section */}
  <div className="left flex-1">
    <h3 className="text-[28px] md:text-[32px] font-bold mb-4">
      Specialized Care Units
    </h3>
    <p className="text-[16px] md:text-[18px] text-gray-700 max-w-lg mb-6">
      Support that fits—personalized programs for your unique path to healing.
    </p>
    <div className="buttons flex gap-4">
      <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition">
        Dementia Care Unit Psychosis Caregiver Support Program
      </button>
      <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition">
        Systemic Family Therapy Unit
      </button>
    </div>
  </div>

  {/* Right Section */}
  <div className="right flex-1 flex justify-center">
    <Image 
      src={care}
      width={400}
      height={400}
      alt="Care Center"
      className="rounded-lg w-full max-w-sm h-auto"
    />
  </div>
</div>
 {/* Dementia Care Unit Section */}
    <div className="max-w-6xl mx-auto p-8 bg-white mb-18">
      
      <div className="text-center mb-8">
        <h1 className="text-[54px] font-semibold text-gray-900 mb-6">
          Dementia Care Unit
        </h1>
        
        <p className="text-gray-700 text-[24px] leading-relaxed mb-2">
        At TCC, we provide compassionate, comprehensive support for individuals experiencing memory loss, confusion, difficulty with daily tasks, and personality changes. Our services include:
        </p>
       
      </div>

      {/* Service Cards */}
      <div className="space-y-6 flex items-center justify-center gap-10  flex-wrap mb-6">
        {/* Neuropsychological Assessments */}
        <div className="bg-green-100 p-6 h-[30vh] rounded-lg w-[30vw]">
          <h3 className="font-bold text-[24px] text-gray-900 text-center mb-3">
            Neuropsychological Assessments
          </h3>
          <p className="text-gray-800 text-center text-[22px] leading-relaxed">
            To evaluate and understand<br />
            cognitive functioning
          </p>
        </div>

        {/* Therapeutic Support */}
        <div className="bg-orange-100 h-[30vh] p-6 rounded-lg">
          <h3 className="font-bold text-[24px] text-gray-900 text-center mb-3">
            Therapeutic Support
          </h3>
          <p className="text-gray-800 text-center text-[22px] leading-relaxed">
            To help manage emotional and behavioral<br />
            changes linked to dementia.
          </p>
        </div>

        {/* Caregiver Guidance */}
        <div className="bg-pink-100 h-[30vh] p-6 rounded-lg">
          <h3 className="font-bold text-[24px] text-gray-900 text-center mb-3">
            Caregiver Guidance
          </h3>
          <p className="text-gray-800 text-center text-[22px] leading-relaxed">
            Offering families practical tools to provide<br />
            compassionate care while also addressing their<br />
            own well-being and preventing burnout.
          </p>
        </div>
      </div>

      {/* Footer Text */}
      <div className="text-center">
        <p className="text-gray-700 text-[24px] leading-relaxed mb-2">
       Using evidence-based approaches, we aim to enhance quality of life and create a safe, supportive environment for both individuals and their families. You’re not alone—we’re here for you.
        </p>
      
      </div>
    </div>

      {/* Systemic Family Therapy Unit Section */}
      <section className="bg-purple-50 rounded-lg p-8 shadow-md">
        <h2 className="text-3xl font-bold text-purple-800 mb-6">Systemic Family Therapy Unit</h2>
        <p className="text-lg text-gray-700">
          TCC's Systemic Family Therapy Unit addresses challenges within family relationships, not just individuals. Led by expert therapists, each 90-120 minute session explores interaction patterns and generational dynamics. Families may work with a single therapist or opt for a team-based approach with reflective input. Drawing from structural, strategic, and narrative therapy, we tailor interventions to support lasting systemic change, improve relationships, and navigate issues like parent-child conflict, marital struggles, and life transitions.
        </p>
      </section>

      {/* programs */}

      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Psychosis Caregiver Support Program –
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            A Flagship Service of TCC
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            At TCC, we offer a comprehensive program to support both individuals experiencing psychosis 
            and their caregivers. Designed to reduce burnout and enhance care, the program includes:
          </p>
        </div>

        {/* Four Service Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Caregiver Support & Education */}
          <div className="bg-blue-100 p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Caregiver Support & Education
            </h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Equipping families with practical skills to manage challenges effectively.
            </p>
          </div>

          {/* Psychiatric & Psychological Interventions */}
          <div className="bg-green-100 p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Psychiatric & Psychological Interventions
            </h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Ensuring early diagnosis and personalized treatment plans.
            </p>
          </div>

          {/* Case Management Approach */}
          <div className="bg-yellow-100 p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Case Management Approach
            </h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Providing ongoing coordination and linking families to vital resources.
            </p>
          </div>

          {/* Multidisciplinary Collaboration */}
          <div className="bg-pink-100 p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Multidisciplinary Collaboration
            </h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Integrating psychiatrists, psychologists, occupational therapists, and care managers 
              for holistic care.
            </p>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="text-center">
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            With a structured, team-based approach, we empower families, improve outcomes, 
            and create a supportive environment where individuals with psychosis can thrive.
          </p>
        </div>
      </div>
      {/* how to contact */}

    <HowToContact bgColor='#E2DFFF' />
    </div>
  )
}

export default page