'use client';

import Image from "next/image";
import React from "react";
import group from "../../../../public/assets/Group.svg";
import { HowToContact } from "@/components/shareds/HowToContact";

const page = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <div className="hero w-full bg-[#D1F2FF] px-4 md:px-[8vw] relative">
        <div className='flex flex-col-reverse lg:flex-row justify-between pt-24 md:pt-[220px] pb-12 md:pb-20 max-w-full w-[1260px] mx-auto'>
          <div className="left w-full lg:w-[550px] animate-fade-in-up order-2 lg:order-1 mt-8 lg:mt-0">
            <h2 className='text-3xl md:text-4xl lg:text-[54px] font-bold leading-tight lg:leading-16 text-gray-900 animate-slide-in-left'>
              Therapy Services at The Compassion Collaborative
            </h2>
            <p className='text-base md:text-lg lg:text-[21px] mt-4 lg:mt-8 text-gray-700 leading-tight animate-fade-in-up delay-300 max-w-2xl'>
              At The Compassion Collaborative, we believe that everyone deserves
              access to quality mental health care tailored to their individual
              needs. To provide clients with the right level of care, we offer a
              range of therapy services designed to match expertise and
              experience with an individual&apos;s mental health goals. Whether
              you&apos;re seeking foundational support, specialized care, or expert
              guidance, TCC has the right therapist for you.
            </p>
          </div>
          <div className="right w-full lg:w-[650px] h-auto lg:h-[20vh] order-1 lg:order-2 lg:mt-28 animate-slide-in">
            <div className="relative w-full h-full">
              <Image 
                src={group} 
                alt="assessment" 
                className="relative z-10 drop-shadow-2xl w-full h-auto"
                layout="responsive"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="py-8 md:py-24 max-w-full w-[1260px] mx-auto px-4">
        <section className="w-full h-auto md:h-[355px] bg-[#FAE1FF] py-8 md:py-11 px-6 md:px-8 rounded-xl text-center shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-[40px] md:text-[54px] lg:text-[54px] font-bold bg-black bg-clip-text text-transparent">
              What we offer
            </h2>
            <p className="text-gray-700 text-[16px] lg:text-[24px] mb-6 md:mb-12 font-medium">
              We offer support tailored to your unique needs—through
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 text-base md:text-lg lg:text-[22px]">
              {[
                "Individual Psychotherapy",
                "Couple and Family Therapy", 
                "Single Session Therapy (SST)"
              ].map((service, index) => (
                <div 
                  key={index} 
                  className="group border-2 w-full md:w-[30vw] h-auto md:h-[92px] border-gray-300 flex items-center justify-center font-semibold px-4 py-3 md:px-6 md:py-6 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <p className="w-full md:w-[70%] transition-colors duration-300 text-center">
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Individual Psychotherapy section */}
      <section className="mt-12 md:mt-[90px] mb-12 md:mb-[120px] px-4">
        <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row gap-8 md:gap-15 items-center">
          <div className="left w-full lg:w-[40vw]">
            <div className="relative group w-full">
              <Image
                src="/assets/individual.svg"
                width={600}
                height={600}
                alt="individual therapy"
                layout="responsive"
                className="w-full h-auto"
              />
            </div>
          </div>
          <div className="right w-full lg:w-[50vw] px-4 md:px-10">
            <h2 className="text-[44px] md:text-[54px] lg:w-[60%] leading-tight font-bold mb-5 md:mb-10 text-black">
              Individual Psychotherapy
            </h2>
            <div>
              <p className="text-base md:text-lg lg:text-[20px] w-full text-[#393939] leading-relaxed">
                A confidential, one-on-one therapeutic process lasting 50–60
                minutes, tailored to each person&apos;s needs. Our diverse team uses
                approaches like Cognitive Behavioral Therapy (CBT), Dialectical
                Behavior Therapy (DBT), Eye Movement Desensitization and
                Reprocessing (EMDR), and Transactional Analysis (TA) to support
                individuals dealing with anxiety, depression, trauma, relationship
                issues, stress, or personal growth—promoting resilience and
                emotional well-being.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-32">
          <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row-reverse gap-8 md:gap-15 items-center">
            <div className="left w-full lg:w-[40vw]">
              <div className="relative group w-full">
                <Image
                  src="/assets/emerging.svg"
                  width={500}
                  height={500}
                  alt="emerging therapists"
                  layout="responsive"
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="right w-full lg:w-[50vw] px-4 md:px-10">
              <h2 className="text-[43px] lg:text-[54px] lg:w-[60%] leading-tight font-bold mb-5 md:mb-10 text-black">
                Emerging Young Therapists
              </h2>
              <div>
                <p className="text-base md:text-lg lg:text-[20px] w-full lg:w-[90%] text-gray-700 leading-relaxed">
                  Our emerging therapists are passionate fresh graduates with a
                  Masters degree in Applied Psychology (Clinical Psychology,
                  Educational Psychology, or Counseling Psychology). They bring a
                  fresh perspective to mental health care and are equipped with
                  the latest techniques and theories to support you on your
                  journey. This affordable option ensures access to quality
                  therapy for those just starting their mental health journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Emerging Therapists */}
      <section className="w-full bg-[#EDFFD5] py-12 md:py-20 px-4 md:px-[8vw] text-center flex-col flex items-center justify-center">
        <div className="relative z-10 flex items-center justify-center flex-col w-full">
          <h2 className="text-2xl md:text-4xl lg:text-[54px] font-bold md:leading-16 leading-6 w-full lg:w-[580px]">
            Why Choose <br className="hidden md:block" /> Emerging <br className="hidden md:block" /> Young Therapists?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10 justify-center items-stretch mt-8 md:mt-12 w-full">
            {[
              "Affordable",
              "Available both in-person and online",
              "Compassionate and well-trained emerging professionals",
              "Guidance under the technical supervision of senior experts",
            ].map((point, index) => (
              <div
                key={index}
                className="group border-2 border-gray-300 items-center flex justify-center w-full h-auto min-h-[120px] md:h-[163px] px-9 py-8 md:px-[62px] md:py-[73px] rounded-2xl text-[20px] lg:text-[24px] font-semibold bg-white/90 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105"
              >
                <span className="transition-colors duration-300 text-center leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experienced Therapists */}
      <section className="px-4 md:px-[90px] py-12 md:py-[104px]">
        <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row-reverse gap-8 md:gap-40 items-center">
          
            <div className="relative group md:w-[400px] w-[200px] items-center justify-center flex">
              <Image
                src="/assets/therapist.svg"
                width={400}
                height={400}
                alt="experienced therapists"
                layout="responsive"
              
              />
         
          </div>
          <div className="right w-full lg:w-[60vw] order-1 lg:order-2">
            <h2 className="text-[44px] lg:text-[54px] w-full lg:w-[60%] md:leading-16 font-bold mb-6 md:mb-10">
              Experienced Therapists
            </h2>
            <div>
              <p className="text-base md:text-lg lg:text-[20px] w-full text-gray-700 leading-relaxed">
                Our senior therapists have advanced degrees Masters/M.Phil/ PhD in
                Applied Psychology (Clinical Psychology, Educational Psychology,
                or Counseling Psychology). They are seasoned experts with proven
                track records in clinical practice in the field of mental health.
                They have guided numerous clients through transformative journeys
                and are trusted for their deep understanding of complex
                psychological issues. These experts often hold advanced
                certifications and leadership roles in the mental health
                community.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-32">
          <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row gap-8 md:gap-40 items-center">
          
              <div className="relative group md:w-[400px] w-[200px] items-center justify-center flex">
                <Image
                  src="/assets/choose.svg"
                  width={400}
                  height={400}
                  alt="why choose"
                  layout="responsive"
                  // className="w-full h-auto"
                />
              
            </div>
            <div className="right w-full lg:w-[50vw] lg:ml-36">
              <h2 className="text-3xl md:text-[42px] w-full lg:w-[60%] leading-tight font-bold mb-6 md:mb-[28px]">
                Why Choose?
              </h2>
              <div>
                <ol className="text-base md:text-lg lg:text-[20px] w-full lg:w-[90%] text-[#393939] space-y-2 md:space-y-1">
                  <li className="flex items-start md:items-center">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 md:mt-0 mr-3 md:mr-4 flex-shrink-0"></span>
                    Proven track record in clinical practice
                  </li>
                  <li className="flex items-start md:items-center">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 md:mt-0 mr-3 md:mr-4 flex-shrink-0"></span>
                    Extensive experience and advanced therapeutic skills
                  </li>
                  <li className="flex items-start md:items-center">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 md:mt-0 mr-3 md:mr-4 flex-shrink-0"></span>
                    Expertise in handling severe and complex cases
                  </li>
                  <li className="flex items-start md:items-center">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 md:mt-0 mr-3 md:mr-4 flex-shrink-0"></span>
                    Insightful and effective approaches for lasting change
                  </li>
                  <li className="flex items-start md:items-center">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 md:mt-0 mr-3 md:mr-4 flex-shrink-0"></span>
                    Available both in-person and online
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Single Session Therapy */}
      <section className="bg-[#E4E8FF] py-12 md:py-20 px-4 md:px-[8vw] text-gray-900">
        <div className="max-w-full w-[1260px] mx-auto flex flex-col lg:flex-row gap-8 md:gap-12 items-start">
          {/* Left Column */}
          <div className="flex-1 w-full">
            <h2 className="text-[44px] lg:text-[54px] font-bold mb-6 md:mb-8 leading-tight">
              Single Session <br /> Therapy (SST)
            </h2>
            <button className="mt-4 md:mt-6 px-6 py-2 md:px-8 md:py-3 border-2 border-black rounded-xl bg-transparent transition-all duration-300 font-semibold text-base md:text-[20px] shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Know More
            </button>
          </div>

          {/* Right Column */}
          <div className="flex-1 w-full text-base lg:text-[20px] leading-relaxed">
            <p className="text-gray-700 leading-relaxed">
              At The Compassion Collaborative (TCC), we are excited to be the first in Bangladesh to introduce <strong>Single Session Therapy (SST)</strong>; a globally recognized approach designed to provide impactful and effective support in just one session.
            </p>
            <p className="mt-4 md:mt-6 text-gray-700 leading-relaxed">
              Life doesn&apos;t wait, and neither should your mental health care. <strong>Single Session Therapy (SST)</strong> is a solution-focused, one-time therapy session designed to provide immediate support when you need it the most. Whether you&apos;re feeling overwhelmed, facing a difficult decision, or simply need a professional space to process your thoughts, our expert therapists are here to help.
            </p>
            <p className="mt-4 md:mt-6 text-gray-700 leading-relaxed">
              At The <strong>Compassion Collaborative (TCC)</strong>, we believe that a single, well-structured session can bring clarity, relief, and a sense of direction. SST is built on the idea that change can begin in just one session, equipping you with practical tools, insights, and coping strategies to navigate life's challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Book Session */}
      <section className="bg-[#FFF8DA] py-12 md:py-20 px-4 md:px-[8vw] text-center text-gray-900">
        <div className="relative z-10 max-w-full w-[1260px] mx-auto">
          <h2 className="text-[44px] lg:text-[54px] leading-tight font-bold mb-6 md:mb-8">
            Book Your Session Today
          </h2>
          <div className="max-w-full lg:max-w-5xl mx-auto backdrop-blur-sm mb-6 md:mb-8">
            <p className="text-base md:text-lg lg:text-[22px] leading-relaxed text-[#393939] font-medium">
              All therapy sessions are conducted in person to foster a supportive, face-to-face therapeutic environment that encourages meaningful connections. Whether you need foundational support or expert guidance, our team is here to help. Choose a therapist who fits your needs and start your journey toward mental well-being today.
            </p>
          </div>
          <button className="bg-[#FFD400] px-6 py-3 md:px-10 md:py-4 rounded-xl transition-all duration-300 font-semibold text-sm md:text-lg shadow-lg hover:shadow-3xl transform hover:-translate-y-2 hover:scale-105">
            BOOK A SESSION
          </button>
        </div>
      </section>

      {/* Contact details */}
      <HowToContact bgColor="#ffffff" />

     
    </div>
  );
};

export default page;