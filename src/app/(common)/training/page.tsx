import Image from "next/image";
import { HowToContact } from "@/components/shareds/HowToContact";
import { Check } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mental Health Training Programs - The Compassion Collaborative",
  description:
    "Professional training and capacity building programs for mental health professionals, students, volunteers, and allied professionals. Clinical supervision and CPD available.",
  keywords:
    "mental health training, professional development, clinical supervision, CPD, capacity building, mental health education, therapist training",
  openGraph: {
    title: "Mental Health Training Programs - The Compassion Collaborative",
    description:
      "Professional training and capacity building programs for mental health professionals, students, volunteers, and allied professionals. Clinical supervision and CPD available.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mental Health Training Programs - The Compassion Collaborative",
    description:
      "Professional training and capacity building programs for mental health professionals, students, volunteers, and allied professionals. Clinical supervision and CPD available.",
  },
};


const page = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full bg-[#FEE9FF] px-4 md:px-[8vw] relative">
        <div className="flex justify-between pt-28 md:pt-[220px] md:flex-row flex-col md:pb-20 pb-6 max-w-full w-[1260px] mx-auto">
          <div className="left w-full lg:w-[45vw] animate-fade-in-up">
            <h2 className="text-3xl lg:text-[54px] font-bold leading-tight max-w-xl lg:leading-16 text-secondary animate-slide-in-left">
              Training Programs at The Compassion Collaborative
            </h2>
            <h3 className="text-[19px] font-bold mt-5 md:mt-[44px] leading-tight">
              Mental Health Training and Capacity Building:
            </h3>
            <p className="text-sm md:text-xl lg:text-[21px] md:mt-[20px] mt-[16px] text-accent leading-tight animate-fade-in-up delay-300 max-w-2xl">
              At The Compassion Collaborative, we believe that everyone deserves
              access to quality mental health care tailored to their individual
              needs. To provide clients with the right level of care, we offer a
              range of therapy services designed to match expertise and
              experience with an individual&apos;s mental health goals. Whether
              you&apos;re seeking foundational support, specialized care, or
              expert guidance, TCC has the right therapist for you.
            </p>
          </div>
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative md:w-[500px] w-full mt-10 md:mt-0 animate-fade-in-right">
              <Image
                src="/assets/training.svg"
                width={500}
                height={500}
                alt="assessment"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Professional Training Cards */}
      <section className="mt-11 md:mt-[124px] bg-white">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* For Mental Health Professionals */}
            <div className="group">
              <div className="md:px-8 px-4 md:py-16 py-8 bg-[#D9DCFF] rounded-[12px] flex flex-col justify-center text-center transition-transform duration-300  md:h-full">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold max-w-lg mb-[20px] md:mb-6 text-secondary leading-tight">
                  For Mental Health Professionals
                </h3>

                <p className="text-sm md:text-xl md:leading-tight text-accent">
                  We offer professional training and clinical supervision to
                  support Continuous Professional Development (CPD). Our
                  structured training programs help psychologists, counselors,
                  and therapists advance their assessment and intervention
                  techniques. Clinical supervision offers a reflective space for
                  professionals to refine ethical practices, ensuring
                  high-quality care.
                </p>
              </div>
            </div>

            {/* For Students, Volunteers, and Allied Professionals */}
            <div className="group">
              <div className="md:px-8 px-4 md:py-16 py-8 bg-[#FFE3D4] rounded-[12px]  flex flex-col justify-center text-center transition-transform duration-300">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-[20px] md:mb-6 text-secondary leading-tight">
                  For Students, Volunteers, and Allied Professionals
                </h3>
                <p className="text-sm md:text-xl md:leading-tight text-accent">
                  Our accessible programs provide mental health education for
                  workers, volunteers, educators, healthcare workers, and other
                  professionals. These sessions focus on understanding mental
                  health, recognizing early signs of distress, developing basic
                  psychological support skills, and promoting emotional
                  resilience. Our aim is to cultivate a compassionate, informed
                  society where mental well-being is prioritized.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Benefit from Our Training? */}
      <section className="mt-11 md:mt-[124px]">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto text-center">
          <h2 className="text-3xl max-w-lg md:text-4xl lg:text-5xl font-bold mb-5 md:mb-16 text-secondary mx-auto leading-tight">
            Who Can Benefit from Our Training?
          </h2>
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-2  gap-8 w-full mx-auto mb-12">
              {/* Capacity-Building Workshops */}
              <div className="group bg-[#DAF5FF]  md:px-8 md:py-6 px-4 py-3  rounded-[8px]   transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
                <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-accent transition-colors">
                  Mental Health Professionals
                </h4>
                <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                  Learn advanced techniques and build capacity to deliver more
                  effective and empathetic services.
                </p>
              </div>

              {/* Psychotherapy/Counselling Services */}
              <div className="group bg-[#FFFADF]  md:px-8 md:py-6 px-4 py-3 rounded-[8px]  transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
                <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-accent transition-colors text-center">
                  Individuals Facing Mental Health Challenges
                </h4>
                <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                  Gain practical tools to better manage your mental health and
                  navigate life’s challenges.
                </p>
              </div>

              {/* Mental Health Awareness Campaigns */}
              <div className="group bg-[#FFE0F5]  md:px-8 md:py-6 px-4 py-3 rounded-[8px]  transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
                <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-accent transition-colors text-center">
                  Supporting Friends & Family Members
                </h4>
                <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                  Discover ways to provide meaningful emotional support to loved
                  ones in need.
                </p>
              </div>

              {/* Crisis Intervention Programs */}
              <div className="group bg-[#E8FFE2]  md:px-8 md:py-6 px-4 py-3 rounded-[8px]  transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
                <h4 className="font-bold text-[20px] md:text-[22px] mb-4 text-accent transition-colors">
                  Mental Health Champions/Volunteers
                </h4>
                <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                  Advocate for mental well-being, support communities, and
                  promote awareness through meaningful action.
                </p>
              </div>
            </div>

            {/* On-Site Mental Health Clinics - Featured */}
            <div className="group bg-[#D7E6FF]  px-[18px] py-[18px] max-w-2xl mx-auto md:py-[22px] md:px-[54px] rounded-[8px]  transition-all duration-300 hover:-translate-y-2 flex items-center justify-center flex-col">
              <h4 className="font-bold text-[20px]  md:text-[22px] mb-4 text-accent transition-colors">
                Anyone Interested in Mental Well-Being
              </h4>
              <p className="md:text-[20px] text-sm text-accent leading-tight text-center">
                Learn evidence-based practices to maintain good mental health
                and build resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-16 md:py-[74px] mt-11 md:mt-[124px]  bg-[#FFFBE6]">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-[64px] font-bold mb-12 md:mb-16 text-secondary">
            What We Offer
          </h2>
          <div className="flex items-center justify-between flex-col md:flex-row gap-8 md:gap-12">
            <div className="flex items-center flex-col justify-center">
              <div className="group mb-5">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 md:w-6 w-6 h-6 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                    <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                  </div>
                  <p className="text-xl md:text-[24px] text-left text-secondary font-bold md:leading-7 md:max-w-md">
                    Capacity-building trainings and workshops for therapists and
                    counselors
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 md:w-6 w-6 h-6 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                    <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                  </div>
                  <p className="text-xl md:text-[24px] text-left text-secondary font-bold md:leading-7 md:max-w-md">
                    Mental health management techniques for individuals
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center flex-col justify-center">
              <div className="group mb-5">
                <div className="flex items-start justify-center gap-3">
                  <div className="flex-shrink-0 md:w-6 w-6 h-6 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                    <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                  </div>
                  <p className="text-xl md:text-[24px] text-left text-secondary font-bold md:leading-7 md:max-w-md">
                    Emotional support training for friends, family, caregivers
                    and volunteers
                  </p>
                </div>
              </div>
              <div className="group">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 md:w-6 w-6 h-6 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                    <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                  </div>
                  <p className="text-xl md:text-[24px] text-left text-secondary font-bold md:leading-7 md:max-w-md">
                    Well-being sessions to promote resilience and self-care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training session */}
      <section className="mt-11 md:mt-[124px] bg-white">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="relative">
              <Image
                src="/assets/train-session.svg"
                alt="training"
                width={400}
                height={450}
              />
            </div>
            <div className="flex-1 text-center max-w-7xl lg:text-left">
              <p className="text-xl md:text-3xl font-semibold leading-relaxed text-secondary">
                Our training sessions are led by experienced professionals
                dedicated to helping participants develop impactful skills and
                insights. Whether you&apos;re a professional or someone
                passionate about mental health, TCC&apos;s programs empower you
                with knowledge and tools for positive change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action strip */}
      <section className="bg-[#FFD400] mt-11 md:mt-[124px] py-4 md:py-[32px]">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto text-center">
          <p className="text-2xl md:text-2xl lg:text-3xl font-bold text-secondary leading-tight">
            Join us in fostering a compassionate and mentally healthy community.
          </p>
        </div>
      </section>

      <HowToContact bgColor="#ffffff" />
    </div>
  );
};

export default page;
