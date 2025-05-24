import Image from "next/image";
import React from "react";
import group from "../../../../public/assets/Group.png";
import { HowToContact } from "@/components/shareds/HowToContact";

const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full h-screen bg-[#d1f2ff] px-[8vw] pt-[10vh]">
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

      {/* second Section */}
      <div className="p-24">
        <section className="w-full bg-[#FFE6FF] py-16 px-6 md:px-[4vw] rounded-xl text-center">
          <h2 className="text-[32px] md:text-[50px] font-bold mb-2">
            What we offer
          </h2>
          <p className="text-gray-700 text-[16px] md:text-[24px] mb-10">
            We offer support tailored to your unique needs—through
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4 text-[24px]">
            <div className="border w-[30vw] border-black flex items-center justify-center font-semibold px-6 py-3 rounded-md ">
              <p className="w-[70%]">Individual Psychotherapy</p>
            </div>
            <div className="border w-[30vw] border-black font-semibold flex items-center justify-center px-6 py-3 rounded-md ">
              <p className="w-[70%]">Couple and Family Therapy</p>
            </div>
            <div className="border w-[30vw] border-black font-semibold flex items-center justify-center px-6 py-3 rounded-md  ">
              <p className="w-[70%]">Single Session Therapy (SST)</p>
            </div>
          </div>
        </section>
      </div>
      {/* left and right section */}
      <section className="pb-24">
        <div className="w-full px-22 flex items-center">
          <div className="left w-[40vw] ml-10">
            <Image
              src="/assets/individual.png"
              width={500}
              height={500}
              alt="tree"
            />
          </div>
          <div className="right w-[50vw]">
            <h2 className="text-[54px] w-[60%] leading-[4vw] font-semibold mb-14">
              Individual Psychotherapy
            </h2>
            <p className="text-[20px] w-[90%]">
              A confidential, one-on-one therapeutic process lasting 50–60
              minutes, tailored to each person's needs. Our diverse team uses
              approaches like Cognitive Behavioral Therapy (CBT), Dialectical
              Behavior Therapy (DBT), Eye Movement Desensitization and
              Reprocessing (EMDR), and Transactional Analysis (TA) to support
              individuals dealing with anxiety, depression, trauma, relationship
              issues, stress, or personal growth—promoting resilience and
              emotional well-being.
            </p>
          </div>
        </div>
        <div>
          <div className="w-full px-22 flex items-center mt-32">
            <div className="left w-[40vw] ml-10">
              <Image
                src="/assets/emerging.svg"
                width={500}
                height={500}
                alt="tree"
              />
            </div>
            <div className="right w-[50vw]">
              <h2 className="text-[54px] w-[60%] leading-[4vw] font-semibold mb-14">
                Emerging Young Therapists
              </h2>
              <p className="text-[20px] w-[90%]">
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
      {/* WhyChooseUs */}
      <section className="w-full bg-[#EEFFE3] py-16 px-6 md:px-[8vw] text-center flex-col flex items-center justify-center">
        <h2 className="text-[28px] md:text-[54px] font-bold mb-2 w-[40%]">
          Why Choose <br className="md:hidden" /> Emerging Young Therapists?
        </h2>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-10">
          {[
            "Affordable",
            "Available both in-person and online",
            "Compassionate and well-trained emerging professionals",
            "Guidance under the technical supervision of senior experts",
          ].map((point, index) => (
            <div
              key={index}
              className="border border-black items-center flex justify-center h-[24vh] px-6 py-6 rounded-lg w-full md:w-[] text-[24px] font-medium bg-transparent hover:shadow-md transition"
            >
              {point}
            </div>
          ))}
        </div>
      </section>
      {/* left and right section */}
      <div className="p-24">
        <section className="w-full bg-[#FFE6FF] py-16 px-6 md:px-[4vw] rounded-xl text-center">
          <h2 className="text-[32px] md:text-[50px] font-bold mb-2">
            What we offer
          </h2>
          <p className="text-gray-700 text-[16px] md:text-[24px] mb-10">
            We offer support tailored to your unique needs—through
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4 text-[24px]">
            <div className="border w-[30vw] border-black flex items-center justify-center font-semibold px-6 py-3 rounded-md ">
              <p className="w-[70%]">Individual Psychotherapy</p>
            </div>
            <div className="border w-[30vw] border-black font-semibold flex items-center justify-center px-6 py-3 rounded-md ">
              <p className="w-[70%]">Couple and Family Therapy</p>
            </div>
            <div className="border w-[30vw] border-black font-semibold flex items-center justify-center px-6 py-3 rounded-md  ">
              <p className="w-[70%]">Single Session Therapy (SST)</p>
            </div>
          </div>
        </section>
      </div>
      {/* left and right section */}
      <section className="pb-24">
        <div className="w-full px-22 flex items-center flex-row-reverse">
          <div className="left w-[40vw] ml-10">
            <Image
              src="/assets/therapist.svg"
              width={350}
              height={350}
              alt="tree"
            />
          </div>
          <div className="right w-[50vw] ml-28">
            <h2 className="text-[54px] w-[60%] leading-[4vw] font-semibold mb-14">
              Experienced Therapists
            </h2>
            <p className="text-[20px] w-[90%]">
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
        <div>
          <div className="w-full px-22 flex items-center mt-32">
            <div className="left w-[40vw] ml-28">
              <Image
                src="/assets/choose.svg"
                width={400}
                height={400}
                alt="tree"
              />
            </div>
            <div className="right w-[50vw] ml-28">
              <h2 className="text-[54px] w-[60%] leading-[4vw] font-semibold mb-14">
                Why Choose?
              </h2>
              <ol className="text-[20px] w-[90%]">
                <li>Proven track record in clinical practice  </li>

                <li>Extensive experience and advanced therapeutic skills</li>
                <li>Expertise in handling severe and complex cases</li>
                <li>Insightful and effective approaches for lasting change</li>
                <li>Available both in-person and online</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      {/* session */}
      <section className="bg-[#EAF1FF] py-16 px-6 md:px-[8vw] text-gray-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-2 items-start">
          {/* Left Column */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-[54px] font-bold mb-4">
              Single Session <br /> Therapy (SST)
            </h2>
            <button className="mt-4 px-6 py-2 border-[1px] border-black rounded-md bg-transparent hover:bg-gray-100 transition font-medium">
              Know More
            </button>
          </div>

          {/* Right Column */}
          <div className="flex-1 text-sm md:text-[20px] leading-relaxed">
            <p>
              At <strong>The Compassion Collaborative (TCC)</strong>, we are
              excited to be the first in Bangladesh to introduce{" "}
              <strong>Single Session Therapy (SST)</strong>: a globally
              recognized approach designed to provide impactful and effective
              support in just one session.
            </p>
            <p className="mt-4">
              <strong>Life doesn’t wait</strong>, and neither should your mental
              health care. <strong>Single Session Therapy (SST)</strong> is a
              solution-focused, one-time therapy session designed to provide
              immediate support when you need it the most.
            </p>
            <p className="mt-4">
              At <strong>The Compassion Collaborative (TCC)</strong>, we believe
              that a single, well-structured session can bring clarity, relief,
              and a sense of direction. <strong>SST</strong> is built on the
              idea that change can begin in just one session.
            </p>
          </div>
        </div>
      </section>
      {/* book session */}
      <section className="bg-[#FFF2B3] py-16 px-6 md:px-[8vw] text-center text-gray-900">
        <h2 className="text-2xl md:text-[54px] font-bold mb-4">
          Book Your Session Today
        </h2>
        <p className="max-w-3xl mx-auto text-[24px] md:text-[20px] leading-relaxed mb-6">
          All therapy sessions are conducted in person to foster a supportive,
          face-to-face therapeutic environment that encourages meaningful
          connections. Whether you need foundational support or expert guidance,
          our team is here to help.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded hover:opacity-90 transition font-medium">
          BOOK A SESSION
        </button>
      </section>
      {/* contact details */}
      <HowToContact bgColor="#ffffff" />
    </div>
  );
};

export default page;
