'use client';

import Image from "next/image";
import React from "react";
import group from "../../../../public/assets/Group.svg";
import { HowToContact } from "@/components/shareds/HowToContact";

const page = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section with gradient */}
      <div className="hero w-full h-screen bg-[#D1F2FF] px-4 md:px-[8vw]  relative">
        
        
        <div className="flex justify-between items-center  max-w-full w-[1260px]  mx-auto pt-[106px]">
          <div className="left w-full lg:w-[550px] pt-8 lg:pt-[12vh] animate-fade-in-up">
            <h2 className="text-xl md:text-[54px] font-bold leading-[8.5vh] text-[#231F20]">
              Therapy Services at The Compassion Collaborative
            </h2>
            <p className="text-[20px] mt-12 leading-[1.8vw] text-[#393939]">
              At The Compassion Collaborative, we believe that everyone deserves
              access to quality mental health care tailored to their individual
              needs. To provide clients with the right level of care, we offer a
              range of therapy services designed to match expertise and
              experience with an individual&apos;s mental health goals. Whether
              you&apos;re seeking foundational support, specialized care, or expert
              guidance, TCC has the right therapist for you.
            </p>
          </div>
          <div className="right w-[750px] h-[20vh] mt-2 animate-slide-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-2xl blur-xl opacity-30 transform scale-110"></div>
              <Image src={group} width={900} height={800} alt="assessment" className="relative z-10 drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview with enhanced gradient */}
      <div className="px-[87px] py-24">
        <section className="w-full h-[355px] bg-[#FAE1FF] py-11 px-8 md:px-8 rounded-3xl text-center shadow-xl relative overflow-hidden">
          {/* Background decoration */}
         
          <div className="relative z-10">
            <h2 className="text-[32px] md:text-[54px] font-bold bg-black bg-clip-text text-transparent">
              What we offer
            </h2>
            <p className="text-gray-700 text-[16px] md:text-[24px] mb-12 font-medium">
              We offer support tailored to your unique needs—through
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6 text-[22px]">
              {[
                "Individual Psychotherapy",
                "Couple and Family Therapy", 
                "Single Session Therapy (SST)"
              ].map((service, index) => (
                <div key={index} className="group border-2 w-[30vw] h-[92px] border-gray-300  flex items-center justify-center font-semibold px-6 py-6 rounded-2xl bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <p className="w-[70%] transition-colors duration-300">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Individual Psychotherapy section */}
      <section className="mt-[90px] mb-[120px]">
        <div className="w-full px-22 flex gap-15 items-center">
          <div className="left w-[40vw] ">
            <div className="relative group">
              <div className="absolute inset-0 transform group-hover:scale-110 transition-transform duration-500"></div>
              <Image
                src="/assets/individual.svg"
                width={600}
                height={600}
                alt="tree"
                // className="relative z-10 rounded-2xl shadow-2xl"
              />
            </div>
          </div>
          <div className="right w-[50vw]">
            <h2 className="text-[32px] md:text-[54px] w-[60%] leading-[4vw] font-bold mb-16 text-black">
              Individual Psychotherapy
            </h2>
            <div className=" rounded-2xl">
              <p className="md:text-[20px] w-[90%] text-[#393939] leading-relaxed">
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

        <div className="mt-32">
          <div className="w-full px-22 flex items-center gap-12">
            <div className="left w-[40vw] ">
              <div className="relative group">
                <div className="absolute inset-0 transform group-hover:scale-110 transition-transform duration-500"></div>
                <Image
                  src="/assets/emerging.svg"
                  width={500}
                  height={500}
                  alt="tree"
                  // className="relative z-10 rounded-2xl shadow-2xl"
                />
              </div>
            </div>
            <div className="right w-[50vw]">
              <h2 className="text-[54px] w-[60%] leading-[4vw] font-bold mb-12">
                Emerging Young Therapists
              </h2>
              <div>
                <p className="text-[20px] w-[90%] text-gray-700 leading-relaxed">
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

      {/* Why Choose Emerging Therapists with enhanced styling */}
      <section className="w-full bg-[#EDFFD5] py-20  px-6 md:px-[8vw] text-center flex-col flex items-center justify-center relative overflow-hidden">
        
        
        <div className="relative z-10 flex items-center justify-center flex-col">
          <h2 className="text-[28px] md:text-[54px]  font-bold leading-[4.5vw]  w-[580px]">
            Why Choose <br /> Emerging <br /> Young Therapists?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 justify-center items-stretch mt-12">
            {[
              "Affordable",
              "Available both in-person and online",
              "Compassionate and well-trained emerging professionals",
              "Guidance under the technical supervision of senior experts",
            ].map((point, index) => (
              <div
                key={index}
                className="group border-2 border-gray-300  items-center flex justify-center w-[290px] h-[163px] px-[62px] py-[73px] rounded-2xl text-[20px] font-semibold bg-white/90 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105"
              >
                <span className=" transition-colors duration-300 text-center leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Duplicate section removed and replaced with Experienced Therapists */}
      <section className="px-[90px] py-[104px]">
        <div className="w-full  flex items-center gap-28 flex-row-reverse">
          <div className="left w-[40vw] ml-10">
            <div className="relative group">
              
              <Image
                src="/assets/therapist.svg"
                width={380}
                height={380}
                alt="tree"
               
              />
            </div>
          </div>
          <div className="right w-[60vw] ml-10">
            <h2 className="text-[54px] w-[60%] leading-[4vw] font-bold mb-10 ">
              Experienced Therapists
            </h2>
            <div>
              <p className="text-[20px] w-[100%] text-gray-700 leading-relaxed">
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

        <div className="mt-32">
          <div className="w-full flex items-center">
            <div className="left w-[40vw] ml-10">
              <div className="relative group">
                <div className="absolute inset-0 transform group-hover:scale-110 transition-transform duration-500"></div>
                <Image
                  src="/assets/choose.svg"
                  width={400}
                  height={400}
                  alt="tree"
                
                />
              </div>
            </div>
            <div className="right w-[50vw] ml-36">
              <h2 className="text-[42px] w-[60%] leading-[4vw] font-bold mb-[28px]">
                Why Choose?
              </h2>
              <div>
                <ol className="text-[20px] w-[90%] text-[#393939] space-y-1">
                  <li className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-4"></span>Proven track record in clinical practice</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-4"></span>Extensive experience and advanced therapeutic skills</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-4"></span>Expertise in handling severe and complex cases</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-4"></span>Insightful and effective approaches for lasting change</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-4"></span>Available both in-person and online</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Single Session Therapy with gradient enhancement */}
      <section className="bg-[#E4E8FF] py-20 px-6 md:px-[8vw] text-gray-900 relative overflow-hidden">
       
        
        <div className="max-w-8xl mx-auto flex flex-col md:flex-row  items-start relative z-10">
          {/* Left Column */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-[54px] font-bold mb-8  leading-tight">
              Single Session <br /> Therapy (SST)
            </h2>
            <button className="mt-6 px-8 py-3 border-2 border-black rounded-xl bg-transparent transition-all duration-300 font-semibold  shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Know More
            </button>
          </div>

          {/* Right Column */}
          <div className="flex-1 text-sm md:text-[20px] leading-relaxed">
            <p className="text-gray-700 leading-[2vw]">
             At The Compassion Collaborative (TCC), we are excited to be the first in Bangladesh to introduce <strong>Single Session Therapy (SST)</strong>;  a globally recognized approach designed to provide impactful and effective support in just one session.
            </p>
            <p className="mt-6 text-gray-700 leading-[2vw]">
              Life doesn&apos;t wait, and neither should your mental health care. <strong>Single Session Therapy (SST)</strong> is a solution-focused, one-time therapy session designed to provide immediate support when you need it the most. Whether you&apos;re feeling overwhelmed, facing a difficult decision, or simply need a professional space to process your thoughts, our expert therapists are here to help.
            </p>
            <p className="mt-6 text-gray-700 leading-[2vw]">
              At The <strong>Compassion Collaborative (TCC)</strong>, we believe that a single, well-structured session can bring clarity, relief, and a sense of direction. SST is built on the idea that change can begin in just one session, equipping you with practical tools, insights, and coping strategies to navigate life’s challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Book Session with enhanced gradient */}
      <section className="bg-[#FFF8DA] py-20 px-6 md:px-[8vw] text-center text-gray-900 relative overflow-hidden">
      
        
        <div className="relative z-10">
          <h2 className="text-2xl md:text-[54px] font-bold mb-8 ">
            Book Your Session Today
          </h2>
          <div className="max-w-5xl mx-auto backdrop-blur-sm  mb-8">
            <p className="text-[20px] md:text-[22px] leading-[2vw] text-[#393939] font-medium">
              All therapy sessions are conducted in person to foster a supportive, face-to-face therapeutic environment that encourages meaningful connections. Whether you need foundational support or expert guidance, our team is here to help. Choose a therapist who fits your needs and start your journey toward mental well-being today.
            </p>
          </div>
          <button className="bg-[#FFD400] px-10 py-4 rounded-xl transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-3xl transform hover:-translate-y-2 hover:scale-105">
            BOOK A SESSION
          </button>
        </div>
      </section>

      {/* Contact details */}
      <HowToContact bgColor="#ffffff" />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-in {
          animation: slide-in 1s ease-out 0.3s both;
        }
      `}</style>
    </div>
  );
};

export default page;