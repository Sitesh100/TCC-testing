"use client";

import { Button } from "@/components/ui/button";

interface Service {
  title: string;
  description: string;
  price: string;
  duration: string;
  bgColor: string;
  accentColor?: string;
  icon?: React.ReactNode;
}

const BookSession = () => {
  const services: Service[] = [
    {
      title: "Psychotherapy",
      description:
        "We offer individual therapy, couples counseling, family therapy, and psychiatric consultations, both in-person and online—tailored to your unique needs.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-[#D1F2FF]",
    },
    {
      title: "Psychiatric Support",
      description:
        "The Compassion Collaborative provides empathetic, non-judgmental psychiatric consultations, prioritizing your well-being through personalized treatment plans that respect your values and create a safe space for healing.",
      price: "1500-2000 BDT",
      duration: "30-40 minutes",
      bgColor: "bg-[#DDFFDA]",
    },
    {
      title: "Single Session Therapy (SST)",
      description:
        "A first in Bangladesh! Our innovative Single Session Therapy (SST) is designed for those seeking immediate, focused, and solution-driven support in just one session. It's flexible, accessible, and an effective way to address pressing concerns without long-term commitment.",
      price: "1500-2000 BDT",
      duration: "80-90 minutes",
      bgColor: "bg-[#FFF9DA]",
    },
    {
      title: "Support Groups For Shared Healing",
      description:
        "We host both peer-led and expert-led support groups, fostering connection, validation, and collective growth for individuals facing similar challenges.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-[#EDF2F9]",
    },
    {
      title: "Mental Health Training & Capacity Building",
      description:
        "Our training programs equip professionals, caregivers, and individuals with essential mental health skills, empowering them to support themselves and others effectively.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-[#FEE9FF]",
    },
    {
      title: "Specialized Care Units",
      description:
        "At TCC, we provide compassionate, comprehensive support for individuals experiencing memory loss, confusion, difficulty with daily tasks, and personality changes.",
      price: "",
      duration: "",
      bgColor: "bg-[#FFE0E0]",
    },
  ];

  return (
    <div className="">
      {/* Hero Section */}
      <div className="support-groups w-full bg-[#FFD2BB] pt-24 md:pt-[200px] pb-11 md:pb-[84px] flex flex-col items-center gap-8 relative overflow-hidden">
        <div className="relative z-10 text-center">
          <h2 className="md:text-[54px] text-[32px] font-bold  text-gray-800 animate-fade-in-up">
            Book a Session
          </h2>
          <p
            className="md:text-[24px] text-[16px] text-gray-700 font-semibold text-center max-w-2xl mx-auto leading-tight animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Book a virtual session with any therapist from anywhere, or visit us
            in person.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto mt-8 px-4 md:px-8">
        {/* Header */}
        <div className="text-center md:mb-12 mb-8 animate-fade-in-up">
          <h1 className="text-xl md:text-3xl font-semibold text-secondary">
            Select a service according to your need
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${service.bgColor} rounded-[12px] py-[34px] px-4 md:px-[43px]  flex flex-col justify-between cursor-pointer relative overflow-hidden group`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Top Section - Title and Description */}
              <div className="flex flex-col">
                <h2 className="text-2xl md:text-3xl text-center md:text-left font-bold text-secondary mb-6 transition-colors duration-300">
                  {service.title}
                </h2>
                <p className=" text-base md:text-2xl text-center md:text-left md:leading-tight text-accent  mb-6 transition-colors duration-300">
                  {service.description}
                </p>
              </div>

              {/* Bottom Section - Price and Duration Tags */}
              {(service.price || service.duration) && (
                <div className="flex md:flex-wrap flex-row md:justify-start justify-center gap-1.5 md:gap-3 mt-auto">
                  {service.price && (
                    <Button variant="ghost" className="text-[16px] items-center px-[12px] md:px-[22px] py-[4px] rounded-[8px] text-xs md:text-base text-accent hover:text-accent border-1 border-black hover:bg-opacity-100 transition-all duration-300 transform hover:scale-105">
                      {service.price}
                    </Button>
                  )}
                  {service.duration && (
                    <Button variant="ghost" className="text-[16px] items-center px-[18px] md:px-[22px] py-[4px] rounded-[8px] text-xs md:text-base  text-accent hover:text-accent border-1 border-black hover:bg-opacity-100 transition-all duration-300 transform hover:scale-105">
                      {service.duration}
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Consultation CTA */}
      <div className="px-4 md:px-32 py-16 mb-16">
        <div className="border-2 border-gray-800 rounded-[12px] w-full min-h-[25vh] p-4 md:p-12 text-center shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 animate-fade-in-up">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Not Sure Which Consultation to Book?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Let our experts guide you to the perfect session for your needs
            </p>
            <button className="bg-[#FFD400] hover:bg-[#FFD700] px-[34px] py-3 text-lg font-bold rounded-[8px] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 text-gray-800">
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BookSession;
