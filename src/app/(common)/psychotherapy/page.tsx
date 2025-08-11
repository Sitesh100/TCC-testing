
import Image from "next/image";
import React from "react";
import group from "../../../../public/assets/Psychotherapy/Group.svg";
import IndividualPsychotherapy from "../../../../public/assets/Psychotherapy/IndividualPsychotherapy.svg";
import emerging from "../../../../public/assets/Psychotherapy/emerging.svg";
import therapist from "../../../../public/assets/Psychotherapy/therapist.svg";
import choose from "../../../../public/assets/Psychotherapy/choose.svg";
import { HowToContact } from "@/components/shareds/HowToContact";
import { chooseTherapists, offers } from "@/constants/psychotherapy";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Therapy Services - The Compassion Collaborative',
  description: 'Quality therapy services tailored to individual needs. Individual psychotherapy, emerging young therapists, experienced therapists, couple and family therapy.',
  keywords: 'psychotherapy, individual therapy, couple therapy, family therapy, CBT, DBT, EMDR, mental health therapy',
  openGraph: {
    title: 'Therapy Services - The Compassion Collaborative',
    description: 'Quality therapy services tailored to individual needs. Individual psychotherapy, emerging young therapists, experienced therapists, couple and family therapy.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Therapy Services - The Compassion Collaborative',
    description: 'Quality therapy services tailored to individual needs. Individual psychotherapy, emerging young therapists, experienced therapists, couple and family therapy.',
  },
};

const PsychotherapyPage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <div className="hero w-full bg-[#D1F2FF] px-4 md:px-[8vw] relative">
        <div className='flex flex-col-reverse lg:flex-row justify-between gap-6 md:gap-0  pt-24 md:pt-[220px] pb-8 md:pb-[100px] max-w-full w-[1260px] mx-auto'>
          <div className="left w-full lg:w-[550px] animate-fade-in-up order-2 lg:order-1 ">
            <h2 className='text-3xl  md:text-[54px] font-bold leading-tight lg:leading-16 text-accent animate-slide-in-left'>
              Therapy Services at The Compassion <br className="md:hidden block" /> Collaborative
            </h2>
            <p className='text-sm  md:text-lg lg:text-[21px] mt-4 lg:mt-16 text-gray-700 leading-tight animate-fade-in-up delay-300 max-w-2xl'>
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
      <div className="pt-12 md:pt-24  px-4 md:px-0 max-w-full w-[1300px] mx-auto ">
        <section className="w-full  bg-[#FAE1FF] py-7 md:py-11 px-6 md:px-8 rounded-[12px] text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl  md:mb-7 leading-normal md:leading-16 md:text-[54px] font-bold  bg-[#231F20] bg-clip-text text-transparent">
              What we offer
            </h2>
            <p className="text-[#231F20] text-base lg:text-2xl md:leading-8 mb-6 md:mb-[54px] font-normal">
              We offer support tailored to your unique needs—through
            </p>

            <div className=" grid md:grid-cols-3 grid-cols-1  gap-6">
              {
                offers?.map((offer, index) => (
                  <div
                    key={index}
                    className=" md:px-16 px-6 py-4 md:py-4 rounded-[8px] border border-black  "
                  >
                    <p className=" text-[#231F20] text-xl md:text-2xl md:leading-7 font-bold transition-colors duration-300 text-center">
                      {offer}
                    </p>
                  </div>
                ))
              }


            </div>
          </div>
        </section>
      </div>

      {/* Individual Psychotherapy section */}
      <section className="mt-12 md:mt-[164px]  px-4 md:px-0 ">
        <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row gap-5 md:gap-9 items-center">
          <div className="left w-full flex-1">
            <Image
              src={IndividualPsychotherapy}
              width={500}
              height={400}
              alt="individual therapy"
              layout="responsive"
              className="w-full h-auto"
            />
          </div>
          <div className="right w-full flex-1 ">
            <h2 className="text-4xl md:text-[54px] lg:w-[60%] md:leading-14 font-bold mb-5 md:mb-10 text-[#231F20]">
              Individual Psychotherapy
            </h2>
            <div>
              <p className="text-sm  md:text-xl font-normal md:leading-6  w-full text-[#393939] ">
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

      </section>
      {/* EmergingF Young Therapists */}

      <section className="mt-8 md:mt-36 px-4 md:px-0 ">
        <div className="max-w-full w-[1260px] mx-auto flex flex-col-reverse lg:flex-row   md:gap-[88px] items-center">
          <div className=" ">
            <Image
              src={emerging}
              width={500}
              height={300}
              alt="emerging therapists"
              layout="responsive"
              className="!w-[250px] md:!w-[500px]  !h-[300px]"

            />
          </div>
          <div className="flex-1">
            <h2 className="text-4xl lg:text-[54px]  md:leading-tight font-bold mb-5 md:mb-10 text-black">
              Emerging <br /> Young Therapists
            </h2>
            <div>
              <p className="text-sm  md:text-xl font-normal md:leading-6  w-full text-[#393939] ">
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
      </section>



      {/* Why Choose Emerging Therapists */}
      <section className=" bg-[#EDFFD5] py-14 md:py-[88px] mt-8 md:mt-[124px] ">
        <div className="max-w-full w-[1260px]  mx-auto  md:px-0 px-2">
          <h2 className="text-3xl text-[#231F20] text-center md:text-[54px] font-bold md:leading-16 leading-10  ">
            Why Choose <br /> Emerging <br /> Young Therapists?
          </h2>
          <div className="grid grid-cols-1 text-center sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 justify-center px-14 md:px-0 items-stretch mt-8 md:mt-12 w-full">


            {
              chooseTherapists?.map((item, index) => (
                <div
                  key={index}
                  className=" md:px-8 px-6 py-4 min-h-[112px] md:w-[266px] flex items-center justify-center md:py-8  rounded-[8px] border border-black "
                >
                  <p className="transition-colors text-lg md:text-2xl font-semibold leading-tight  duration-300 text-center md:leading-7">
                    {item}
                  </p>
                </div>
              ))
            }

          </div>
        </div>
      </section>

      {/* Experienced Therapists */}

      <section className="mt-12 md:mt-[100px]  ">
        <div className="max-w-full w-[1260px] mx-auto md:px-0 px-4 flex flex-col-reverse lg:flex-row-reverse gap-8 md:gap-40 items-center">

          <div className="relative group md:w-[400px] w-[200px] items-center justify-center flex">
            <Image
              src={therapist}
              width={400}
              height={400}
              alt="experienced therapists"
              layout="responsive"

            />

          </div>
          <div className="right w-full lg:w-[60vw] order-1 lg:order-2">
            <h2 className="text-4xl md:text-[54px] w-full  md:leading-16 font-bold mb-5 md:mb-10">
              Experienced <br /> Therapists
            </h2>
            <div>
              <p className="text-sm  md:text-xl font-normal leading-normal  w-full text-[#393939] ">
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
      </section>

      <section className="mt-12 md:mt-[100px] ">


        <div className="max-w-full w-[1260px] mx-auto px-4 md:px-0 flex flex-col-reverse lg:flex-row gap-8 md:gap-40 items-center">

          <div className="relative group md:w-[400px] w-[200px] items-center justify-center flex">
            <Image
              src={choose}
              width={400}
              height={400}
              alt="why choose"
              layout="responsive"
            // className="w-full h-auto"
            />

          </div>
          <div className="right w-full lg:w-[50vw] lg:ml-36">
            <h2 className="text-3xl md:text-[42px] w-full  md:leading-tight font-bold mb-5 md:mb-[28px]">
              Why Choose?
            </h2>
            <div>
              <ul className="text-sm  ml-5  md:text-xl  font-normal leading-normal  w-full text-[#393939] ">
                <li className="list-disc list-item list-outside ">
                  Proven track record in clinical practice
                </li>
                <li className="list-disc list-item list-outside ">
                  Extensive experience and advanced therapeutic skills
                </li>
                <li className="list-disc list-item list-outside ">
                  Expertise in handling severe and complex cases
                </li>
                <li className="list-disc list-item list-outside ">
                  Insightful and effective approaches for lasting change
                </li>
                <li className="list-disc list-item list-outside ">
                  Available both in-person and online
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* Couple and Family Therapy */}

      <section className="max-w-full w-[1260px] mx-auto md:px-0 px-4 mt-12 md:mt-[204px]">
        <div className="bg-[#FFE7D5] rounded-[12px] md:py-14 px-4 py-6 md:px-48">

          <h2 className="text-secondary text-center mb-5 md:mb-16 text-3xl md:text-[54px] font-bold  md:leading-16">Couple and <br /> Family Therapy</h2>
          <p className="text-accent text-sm md:text-xl font-normal leading-6 text-center ">
            A structured <span className="font-semibold">90-120-minute</span> session involving two or more family members, guided by systemic family therapists. The focus is on improving communication, resolving conflicts, and strengthening relationships by addressing challenges within the context of family dynamics.
          </p>
        </div>

      </section>

      {/* Single Session Therapy */}
      <section className="bg-[#E4E8FF] mt-12 md:mt-[134px] py-8 md:py-16 ">
        <div className="max-w-full w-[1260px] md:px-0 px-4 mx-auto flex flex-col lg:flex-row gap-6 md:gap-10 items-start">
          <div className="flex-1">
            <h2 className="text-3xl lg:text-[54px] font-bold  md:mb-16">
              Single Session <br /> Therapy (SST)
            </h2>

            <div className="hidden md:block">
              <Link href="/tcc-sst">
                <Button variant="ghost" className="cursor-pointer text-black uppercase  px-5  md:px-9 md:py-6 py-4 border border-black rounded-[8px]  text-xs md:text-base font-semibold">
                  Know More

                </Button></Link>
            </div>
          </div>

          <div className="flex-1 w-full text-[#393939] text-sm font-normal md:text-[20px] md:leading-7">
            <p className="">
              At The Compassion Collaborative (TCC), we are excited to be the first in Bangladesh to introduce <strong>Single Session Therapy (SST)</strong>; a globally recognized approach designed to provide impactful and effective support in just one session.
            </p>
            <p className="mt-4 md:mt-6 ">
              Life doesn&apos;t wait, and neither should your mental health care. <strong>Single Session Therapy (SST)</strong> is a solution-focused, one-time therapy session designed to provide immediate support when you need it the most. Whether you&apos;re feeling overwhelmed, facing a difficult decision, or simply need a professional space to process your thoughts, our expert therapists are here to help.
            </p>
            <p className="mt-4 md:mt-6  ">
              At The <strong>Compassion Collaborative (TCC)</strong>, we believe that a single, well-structured session can bring clarity, relief, and a sense of direction. SST is built on the idea that change can begin in just one session, equipping you with practical tools, insights, and coping strategies to navigate life`s challenges.
            </p>

          </div>
          <div className="text-center md:hidden block md:text-left w-full md:w-auto">
            <Link href="/tcc-sst">
              <Button variant="ghost" className=" text-black uppercase  px-5  md:px-9 md:py-6 py-4 border border-black rounded-[8px]  text-xs md:text-base font-semibold">
                Know More

              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* Book Session */}
      <section className="bg-[#FFF8DA] py-12 md:py-20 px-4 md:px-[186px] text-center text-black">
        <div className="relative z-10 max-w-full w-[1260px] mx-auto">
          <h2 className="text-4xl md:text-[54px] md:leading-tight font-bold mb-5 md:mb-8">
            Book Your Session Today
          </h2>
          <div className="max-w-full lg:max-w-5xl mx-auto backdrop-blur-sm mb-6 md:mb-8">
            <p className="text-sm md:text-lg lg:text-[22px] leading-relaxed text-[#393939] font-medium">
              All therapy sessions are conducted in person to foster a supportive, face-to-face therapeutic environment that encourages meaningful connections. Whether you need foundational support or expert guidance, our team is here to help. Choose a therapist who fits your needs and start your journey toward mental well-being today.
            </p>
          </div>
          <Link href="/confirm-book">
            <Button className=" text-black uppercase cursor-pointer bg-[#FFD400] px-5  md:px-9 md:py-6 py-4 hover:bg-[#FFD400] rounded-[8px]  text-xs md:text-base font-semibold">
              Book a Session
            </Button></Link>
        </div>
      </section>

      {/* Contact details */}
      <HowToContact bgColor="#FFF" />


    </div>
  );
};

export default PsychotherapyPage;