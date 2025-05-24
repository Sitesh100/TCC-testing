import React from 'react'
import group from '../../../../public/assets/Group.png'
import Image from 'next/image'
import { HowToContact } from '@/components/shareds/HowToContact'

const page = () => {
  return (
    <div>
        {/* Hero section */}
      <div className="hero w-full h-screen bg-[#fee9ff] px-[8vw] pt-[10vh]">
        <div className="w-full flex items-center justify-between">
          <div className="left w-[600px] pt-[20vh]">
            <h2 className="text-[60px] font-semibold leading-[8.5vh]">
              Therapy Services at The Compassion Collaborative
            </h2>
            <p className="text-[20px] mt-8">
              At The Compassion Collaborative, we believe that everyone deserves
              access to quality mental health care tailored to their individual
              needs. To provide clients with the right level of care, we offer a
              range of therapy services designed to match expertise and
              experience with an individual's mental health goals. Whether
              you're seeking foundational support, specialized care, or expert
              guidance, TCC has the right therapist for you.
            </p>
          </div>
          <div className="right w-[650px] h-[20vh] mt-2">
            <Image src={group} width={800} height={800} alt="assessment" />
          </div>
        </div>
      </div>
      <div>
        {/* For Mental Health Professionals */}
    <div className="p-6 bg-[#E6E8FA] rounded-lg">
      <h4 className="text-[20px] font-semibold mb-3">For Mental Health Professionals</h4>
      <p className="text-[16px] text-gray-700">
        We offer professional training and clinical supervision to support Continuous Professional Development (CPD). Our structured training programs help psychologists, counselors, and therapists advance their assessment and intervention techniques. Clinical supervision offers a reflective space for professionals to refine ethical practices, ensuring high-quality care.
      </p>
    </div>

    {/* For Students, Volunteers, and Allied Professionals */}
    <div className="p-6 bg-[#FFF3E7] rounded-lg">
      <h4 className="text-[20px] font-semibold mb-3">For Students, Volunteers, and Allied Professionals</h4>
      <p className="text-[16px] text-gray-700">
        Our accessible programs provide mental health education for workers, volunteers, educators, healthcare workers, and other professionals. These sessions focus on understanding mental health, recognizing early signs of distress, developing basic psychological support skills, and promoting emotional resilience. Our aim is to cultivate a compassionate, informed society where mental well-being is prioritized.
      </p>
    </div>
      </div>
      {/* Who Can Benefit from Our Training? */}
      <div className="who-benefits w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-center">
  <h3 className="text-[28px] md:text-[32px] font-bold mb-8">
    Who Can Benefit from Our Training?
  </h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    

    {/* Individuals Facing Mental Health Challenges */}
    <div className="p-6 bg-[#E7F7F5] rounded-lg">
      <h4 className="text-[20px] font-semibold mb-3">Individuals Facing Mental Health Challenges</h4>
      <p className="text-[16px] text-gray-700">
        Gain practical tools to better manage your mental health and navigate life’s challenges.
      </p>
    </div>

    {/* Supporting Friends & Family Members */}
    <div className="p-6 bg-[#F3E7FB] rounded-lg">
      <h4 className="text-[20px] font-semibold mb-3">Supporting Friends & Family Members</h4>
      <p className="text-[16px] text-gray-700">
        Discover ways to provide meaningful emotional support to loved ones in need.
      </p>
    </div>

    {/* Mental Health Champions/Volunteers */}
    <div className="p-6 bg-[#FBE7F2] rounded-lg">
      <h4 className="text-[20px] font-semibold mb-3">Mental Health Champions/Volunteers</h4>
      <p className="text-[16px] text-gray-700">
        Advocate for mental well-being, support communities, and promote meaningful action.
      </p>
    </div>

    {/* Anyone Interested in Mental Well-Being */}
    <div className="p-6 bg-[#E7F0FA] rounded-lg md:col-span-2 lg:col-span-1">
      <h4 className="text-[20px] font-semibold mb-3">Anyone Interested in Mental Well-Being</h4>
      <p className="text-[16px] text-gray-700">
        Learn evidence-based practices to maintain good mental health and build resilience.
      </p>
    </div>
  </div>
</div>
{/* what we offer */}
<div className="what-we-offer w-full bg-[#EDF2F9] px-[8vw] py-[10vh] text-left">
  <h3 className="text-[28px] md:text-[32px] font-bold mb-6">
    What We Offer
  </h3>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Capacity-building trainings and workshops for therapists and counselors
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Emotional support training for friends, family, caregivers and volunteers
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Mental health techniques for individuals
      </p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-green-500 text-[20px]">✔</span>
      <p className="text-[16px] md:text-[18px] text-gray-700">
        Well-being sessions to promote resilience and selfcare
      </p>
    </div>
  </div>
</div>
<HowToContact bgColor='#ffffff' />
    </div>
  )
}

export default page