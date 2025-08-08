import OrgFrom from "@/components/modules/organizational/OrgFrom";
import { HowToContact } from "@/components/shareds/HowToContact";

import { benefits } from "@/constants/organizational";
import { Check } from "lucide-react";
import Image from "next/image";
import React from "react";
import orgImage from "../../../../public/assets/organizational/orgservice.png";
import partner from "../../../../public/assets/organizational/partner.svg";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organizational Wellbeing Services - The Compassion Collaborative",
  description:
    "Foster a healthier, more resilient workplace with TCC's organizational wellbeing services. From crisis intervention to capacity-building workshops.",
  keywords:
    "organizational wellbeing, workplace mental health, employee counseling, crisis intervention, capacity building workshops, team building",
  openGraph: {
    title: "Organizational Wellbeing Services - The Compassion Collaborative",
    description:
      "Foster a healthier, more resilient workplace with TCC's organizational wellbeing services. From crisis intervention to capacity-building workshops.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Organizational Wellbeing Services - The Compassion Collaborative",
    description:
      "Foster a healthier, more resilient workplace with TCC's organizational wellbeing services. From crisis intervention to capacity-building workshops.",
  },
};

const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full bg-[#9DC48F87]  text-center pt-24 md:pt-[200px]">
        <div className="relative z-10 max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <h2 className="text-3xl md:text-[54px] font-bold md:leading-16 mb-5 md:mb-10 text-secondary">
            Organizational
            <br />
            Wellbeing Services
          </h2>

          <p className="text-sm text-accent  md:text-xl md:max-w-3xl mx-auto mb-5 leading-tight md:mb-14 md:leading-6">
            TCC&apos;s Organizational Well-Being Services are designed to foster
            a healthier, more resilient workplace by addressing mental health
            and emotional well-being at both individual and team levels. From
            crisis intervention and employee counseling to capacity-building
            workshops and team-building sessions, we offer tailored solutions to
            enhance workplace harmony and productivity. By prioritizing mental
            well-being, organizations can create a supportive environment where
            employees thrive personally and professionally.
          </p>

          <div className=" flex justify-center md:mt-16 -mb-[80px] rounded-[8px] overflow-hidden">
            <Image
              src={orgImage.src}
              width={616}
              height={350}
              alt="You're never alone with us"
              className="rounded-[8px] "
            />
          </div>
          {/* </div> */}
        </div>
      </div>

      {/* Key Offerings */}
      <div className="bg-white md:pt-44 pt-24 pb-11 md:pb-20">
        <div className="text-center md:mb-16 md:px-[124px]">
          <h3 className="text-3xl md:text-[54px] font-bold text-secondary mb-6">
            Our Key Offerings
          </h3>
        </div>

        <div className=" px-4 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2  gap-6 max-w-7xl mx-auto mb-6 md:mb-6">
            {/* Capacity-Building Workshops */}
            <div className="group bg-white   py-4  md:py-[22px] md:px-[54px] rounded-[8px]  px-3 border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary text-center leading-tight transition-colors">
                Capacity-Building Workshops
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Customized workshops to help employees develop key skills
                including stress management, emotional intelligence, and
                conflict resolution techniques.
              </p>
            </div>

            {/* Psychotherapy/Counselling Services */}
            <div className="group bg-white  py-4 md:py-[22px] md:px-[54px]  rounded-[8px]  px-4 border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary leading-tight transition-colors text-center">
                Psychotherapy/ Counseling Services
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Private, confidential in-person therapy sessions to support
                employees in navigating both professional and personal
                challenges.
              </p>
            </div>

            {/* Mental Health Awareness Campaigns */}
            <div className="group bg-white  py-4  md:py-[22px] md:px-[54px] rounded-[8px]  px-4 border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary transition-colors text-center leading-tight">
                Mental Health Awareness Campaigns
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Interactive programs and initiatives designed to break mental
                health stigma and foster a supportive workplace culture
              </p>
            </div>

            {/* Crisis Intervention Programs */}
            <div className="group bg-white py-4 md:py-[22px] md:px-[54px]  rounded-[8px]  px-4 border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary transition-colors text-center leading-tight">
                Crisis Intervention Programs
              </h4>
              <p className="md:text-[20px] text-[15px] text-accent leading-tight text-center">
                Immediate support services during critical incidents to help
                employees manage acute stress, grief, or trauma.
              </p>
            </div>

            {/* Leadership Coaching */}
            <div className="group bg-white  md:py-[22px] md:px-[54px] py-4 rounded-[8px]  px-4 border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary transition-colors text-center leading-tight">
                Leadership Coaching
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Personalized mental health coaching for managers and team
                leaders to foster resilience, improve interpersonal
                relationships, and lead with empathy.
              </p>
            </div>

            {/* Consultation & Support */}
            <div className="group bg-white  md:py-[22px] py-4 md:px-[54px] rounded-[8px]   border border-[#231F20] hover:bg-[#DAF5FF] transition-all duration-300  px-4 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary transition-colors text-center leading-tight">
                Consultation & Support
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Expert guidance for HR and management in designing mental health
                policies and creating supportive practices tailored to
                organizational needs.
              </p>
            </div>
          </div>

          {/* On-Site Mental Health Clinics - Featured */}
          <div className="group bg-white  max-w-2xl mx-auto py-4 md:py-[22px] px-4 md:px-[54px] rounded-[8px]   border border-[#231F20] hover:bg-[#DAF5FF]  transition-all duration-300  flex items-center justify-center flex-col">
            <h4 className="font-bold text-[19px] xs:text-[20px] md:text-[22px] mb-2 md:mb-4 text-secondary transition-colors text-center leading-tight">
              On-Site Mental Health Clinics
            </h4>
            <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
              Regular or periodic on-site therapy services, bringing mental
              health care directly to your workplace for better accessibility.
            </p>
          </div>
        </div>
      </div>

      {/* Benefits and Contact Form section */}
      <div className="w-full bg-[#F5F5DC]  px-4 md:px-0 py-11 md:py-[140px]">
        <div className="max-w-full w-[1260px]  mx-auto">
          {/* Benefits Section */}
          <div className="flex flex-col lg:flex-row items-center gap-16 ">
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <Image
                  src={partner}
                  alt="partner"
                  width={500}
                  height={500}
                  className="relative z-10"
                />
              </div>
            </div>

            <div className="lg:w-1/2">
              <h2 className="text-4xl  md:text-[44px] font-bold text-secondary mb-5 md:mb-14  md:leading-14">
                Benefits of
                <br />{" "}
                <span className=" md:text-[64px] text-3xl">
                  Partnering with us
                </span>
              </h2>
              <div className="space-y-3 md:space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                      <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                    </div>
                    <p className="text-xl md:text-2xl text-accent group-hover:text-gray-900 transition-colors duration-300">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-white md:pt-[104px]  pt-11 flex items-center justify-center flex-col">
        <div className="text-center max-w-full w-[1260px]  md:px-0 px-4 mx-auto mb-16 ">
          <h3 className="text-3xl md:text-[56px] leading-tight font-bold   mb-5 md:mb-11 text-secondary">
            Your organization&apos;s success <br /> starts with its people.
          </h3>
          <p className="md:text-[24px] text-sm text-accent font-semibold md:leading-7 mb-5 md:mb-9 max-w-xl mx-auto">
            Let us be your partner in building a mentally healthier, <br /> more
            productive workplace.
          </p>

          <div className="border border-black rounded-[8px] px-5 md:px-28 py-6 md:py-24">
            <OrgFrom />
          </div>
        </div>
      </div>

      <HowToContact bgColor="#FEE9FF" />
    </div>
  );
};

export default page;
