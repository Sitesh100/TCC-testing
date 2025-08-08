import care from "../../../../public/assets/care-unit.png";
import Image from "next/image";
import { HowToContact } from "@/components/shareds/HowToContact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Specialized Care Units - The Compassion Collaborative",
  description:
    "Personalized programs for unique healing paths. Dementia Care Unit, Systemic Family Therapy Unit, and Psychosis Caregiver Support Program.",
  keywords:
    "specialized care, dementia care, family therapy, psychosis support, caregiver support, neuropsychological assessment",
  openGraph: {
    title: "Specialized Care Units - The Compassion Collaborative",
    description:
      "Personalized programs for unique healing paths. Dementia Care Unit, Systemic Family Therapy Unit, and Psychosis Caregiver Support Program.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Specialized Care Units - The Compassion Collaborative",
    description:
      "Personalized programs for unique healing paths. Dementia Care Unit, Systemic Family Therapy Unit, and Psychosis Caregiver Support Program.",
  },
};

const page = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section with Gradient */}
      <div className="hero w-full bg-[#FFE0E0] px-4 relative">
        <section className="specialized-care mx-auto pt-16 md:pt-[220px] gap-8 pb-12 md:pb-20 max-w-[1260px] h-auto md:h-[600px] lg:h-[735px] flex flex-col-reverse lg:flex-row items-center justify-center">
          {/* Left Section */}
          <div className="left w-full lg:w-1/2 animate-fade-in-up order-2 lg:order-1 h-full flex ">
            <div className="max-w-[600px] mx-auto lg:mx-0 py-8 lg:py-0">
              <h1 className="text-[44px] lg:text-[60px] leading-tight font-bold mb-6 text-accent">
                Specialized Care Units
              </h1>
              <p className="text-lg md:text-[22px] text-accent mb-8 leading-relaxed">
                Support that fits—personalized programs for your unique path to
                healing.
              </p>
              <div className="buttons grid grid-cols-2 gap-4 max-w-xl">
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-700 w-full sm:w-[270px]  py-4 h-[46px] md:h-[60px] flex items-center justify-center bbg-transparent text-accent px-0 xs:px-6 xs:py-4 text-[13px] leading-tight xs:text-md md:text-lg font-bold rounded-md ">
                    Dementia Care Unit
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-700 bg-transparent text-center font-bold md:h-[60px] text-accent flex items-center justify-center w-full sm:w-[270px] h-[46px] px-3 md:px-10 xs:py-4 text-[13px] leading-tight xs:text-lg md:text-lg rounded-md ">
                    Systemic Family Therapy Unit
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="border-2 border-gray-700 bg-transparent font-bold text-center md:h-[60px] text-accent text-base md:text-lg flex items-center justify-center w-full sm:w-[270px] h-[46px] md:px-6 py-0 rounded-md  px-0 xs:px-6 xs:py-4 text-[13px] leading-tight xs:text-md">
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
      <section className="pt-11 md:pt-24 ">
        <div className=" max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-[54px]  text-secondary font-bold mb-5 md:mb-8">
              Dementia Care Unit
            </h2>
            <p className="text-accent text-base md:text-2xl leading-relaxed max-w-5xl mx-auto">
              At TCC, we provide compassionate, comprehensive support for
              individuals experiencing memory loss, confusion, difficulty with
              daily tasks, and personality changes. Our services include:
            </p>
          </div>

          {/* Service Cards with Gradients */}
          <div className="flex items-center justify-center flex-wrap gap-8 mb-12">
            {/* Neuropsychological Assessments */}
            <div className="group w-[504px]">
              <div className="bg-[#DCFFDA] p-8 rounded-[8px]  h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl  text-accent text-center mb-3 md:mb-6">
                  Neuropsychological Assessments
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  To evaluate and understand <br /> cognitive functioning
                </p>
              </div>
            </div>

            {/* Therapeutic Support */}
            <div className="group w-[504px]">
              <div className="bg-[#FFDED8] p-8 rounded-[8px]  h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl  text-accent text-center mb-3 md:mb-6">
                  Therapeutic Support
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  To help manage emotional and behavioral changes linked to
                  dementia
                </p>
              </div>
            </div>

            {/* Caregiver Guidance */}
            <div className="group w-[504px]">
              <div className="bg-[#FFE0F5] p-8 rounded-[8px]  h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl  text-accent text-center mb-3 md:mb-6">
                  Caregiver Guidance
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  Offering families practical tools to provide compassionate
                  care while also addressing their own well-being and preventing
                  burnout
                </p>
              </div>
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-center">
            <p className="text-secondary text-base md:text-2xl font-bold leading-relaxed max-w-4xl mx-auto">
              Using evidence-based approaches, we aim to enhance quality of life
              and create a safe, supportive environment for both individuals and
              their families. You&apos;re not alone we&apos;re here for you.
            </p>
          </div>
        </div>
      </section>

      {/* Systemic Family Therapy Unit Section */}
      <section className="pt-11 md:pt-24">
        <div className=" max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="bg-[#CBF1FF] rounded-[8px] p-8 md:p-12 lg:p-16 ">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-5 md:mb-12 text-center leading-tight text-accent">
              Systemic Family Therapy Unit
            </h2>
            <p className="text-sm md:text-xl lg:text-2xl text-accent leading-relaxed text-center max-w-6xl mx-auto">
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
      <section className="py-11 md:py-24">
        <div className=" max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-accent mb-5 md:mb-8 leading-tight">
              Psychosis Caregiver Support Program – A Flagship Service of TCC
            </h2>
            <p className="text-base md:text-2xl text-accent leading-relaxed max-w-6xl mx-auto">
              At TCC, we offer a comprehensive program to support both
              individuals experiencing psychosis and their caregivers. Designed
              to reduce burnout and enhance care, the program includes:
            </p>
          </div>

          {/* Four Service Boxes with Gradients */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Caregiver Support & Education */}
            <div className="group">
              <div className="bg-[#DAF0FF] p-8 md:p-10 rounded-[8px] ">
                <h3 className="text-xl md:text-3xl font-bold text-accent md:mb-6 text-center mb-3">
                  Caregiver Support & Education
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  Equipping families with practical skills to manage challenges
                  effectively.
                </p>
              </div>
            </div>

            {/* Psychiatric & Psychological Interventions */}
            <div className="group">
              <div className="bg-[#D8FFE4] p-8 md:p-10 rounded-[8px] ">
                <h3 className="text-xl md:text-3xl font-bold text-accent md:mb-6 text-center mb-3">
                  Psychiatric & Psychological Interventions
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  Ensuring early diagnosis and personalized treatment plans.
                </p>
              </div>
            </div>

            {/* Case Management Approach */}
            <div className="group">
              <div className="bg-[#FAFFE0] p-8 md:p-10 rounded-[8px] ">
                <h3 className="text-xl md:text-3xl font-bold text-accent md:mb-6 text-center mb-3">
                  Case Management Approach
                </h3>
                <p className="text-accent text-center text-sm md:text-xl leading-relaxed">
                  Providing ongoing coordination and linking families to vital
                  resources.
                </p>
              </div>
            </div>

            {/* Multidisciplinary Collaboration */}
            <div className="group">
              <div className="bg-[#F9CDFF] p-8 md:p-10 rounded-[8px] ">
                <h3 className="text-xl md:text-3xl font-bold text-accent md:mb-6 mb-3 text-center">
                  Multidisciplinary Collaboration
                </h3>
                <p className="text-accent  text-center text-sm md:text-xl leading-relaxed">
                  Integrating psychiatrists, psychologists, occupational
                  therapists, and care managers for holistic care.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Statement */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-8 md:p-12 rounded-[8px]">
              <p className="text-xl font-semibold md:text-2xl text-accent leading-relaxed max-w-4xl mx-auto ">
                With a structured, team-based approach, we empower families,
                improve outcomes, and create a supportive environment where
                individuals with psychosis can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <HowToContact bgColor="#E2DFFF" />
    </div>
  );
};

export default page;
