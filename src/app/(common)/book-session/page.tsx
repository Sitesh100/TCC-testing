'use client'
import React, { useState } from "react";

interface Service {
  title: string;
  description: string;
  price: string;
  duration: string;
  bgColor: string;
  hoverBgColor: string;
  borderColor?: string;
  accentColor?: string;
  icon?: React.ReactNode;
}

const BookSession = () => {
   const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const services: Service[] = [
    {
      title: "Psychotherapy",
      description: "We offer individual therapy, couples counseling, family therapy, and psychiatric consultations, both in-person and online—tailored to your unique needs.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-blue-50",
      hoverBgColor: "bg-blue-100",
    },
    {
      title: "Psychiatric Support",
      description: "The Compassion Collaborative provides empathetic, non-judgmental psychiatric consultations, prioritizing your well-being through personalized treatment plans that respect your values and create a safe space for healing.",
      price: "1500-2000 BDT",
      duration: "30-40 minutes",
      bgColor: "bg-green-50",
      hoverBgColor: "bg-green-100",
    },
    {
      title: "Single Session Therapy (SST)",
      description: "A first in Bangladesh! Our innovative Single Session Therapy (SST) is designed for those seeking immediate, focused, and solution-driven support in just one session. It's flexible, accessible, and an effective way to address pressing concerns without long-term commitment.",
      price: "1500-2000 BDT",
      duration: "80-90 minutes",
      bgColor: "bg-yellow-50",
      hoverBgColor: "bg-yellow-100",
    },
    {
      title: "Support Groups For Shared Healing",
      description: "We host both peer-led and expert-led support groups, fostering connection, validation, and collective growth for individuals facing similar challenges.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-purple-50",
      hoverBgColor: "bg-purple-100",
    },
    {
      title: "Mental Health Training & Capacity Building",
      description: "Our training programs equip professionals, caregivers, and individuals with essential mental health skills, empowering them to support themselves and others effectively.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-pink-50",
      hoverBgColor: "bg-pink-100",
    },
    {
      title: "Specialized Care Units",
      description: "At TCC, we provide compassionate, comprehensive support for individuals experiencing memory loss, confusion, difficulty with daily tasks, and personality changes.",
      price: "",
      duration: "",
      bgColor: "bg-red-50",
      hoverBgColor: "bg-red-100",
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="support-groups w-full bg-[#FFD2BB] px-4 md:px-[8vw] pt-[15vh] md:pt-[20vh] flex flex-col items-center gap-8 min-h-[50vh] md:h-[56vh] relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-white rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 text-center">
          <h2 className="md:text-[54px] text-[32px] font-bold mt-8 text-gray-800 animate-fade-in-up">
            Book a Session
          </h2>
          <p className='md:text-[22px] text-[16px] text-gray-700 mt-6 font-semibold text-center max-w-2xl mx-auto leading-relaxed animate-fade-in-up' style={{animationDelay: '0.6s'}}>
            Book a virtual session with any therapist from anywhere, or visit us in person.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto mt-16 px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Select a service according to your need
          </h1>
          <div className="w-24 h-1 bg-[#FFD400] mx-auto rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${hoveredCard === index ? service.hoverBgColor : service.bgColor} ${service.borderColor} border-2 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer animate-fade-in-up relative overflow-hidden group`}
              style={{animationDelay: `${index * 0.1}s`}}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Accent bar */}
              <div className={`absolute top-0 left-0 w-full h-1 ${service.accentColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              
              {/* Icon */}
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 group-hover:text-gray-800 transition-colors duration-300">
                {service.title}
              </h2>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-8 group-hover:text-gray-800 transition-colors duration-300">
                {service.description}
              </p>

              {/* Price and Duration Tags */}
              {(service.price || service.duration) && (
                <div className="flex flex-wrap gap-3">
                  {service.price && (
                    <span className="inline-flex items-center px-4 py-2 rounded-xl text-base font-semibold bg-white bg-opacity-80 text-gray-800 border-2 border-gray-200 hover:bg-opacity-100 transition-all duration-300 transform hover:scale-105">
                      💰 {service.price}
                    </span>
                  )}
                  {service.duration && (
                    <span className="inline-flex items-center px-4 py-2 rounded-xl text-base font-semibold bg-white bg-opacity-80 text-gray-800 border-2 border-gray-200 hover:bg-opacity-100 transition-all duration-300 transform hover:scale-105">
                      ⏱️ {service.duration}
                    </span>
                  )}
                </div>
              )}

              {/* Book Now Button */}
              {/* <button className="mt-6 w-full bg-[#FFD400] hover:bg-[#FFD700] text-gray-800 font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg opacity-0 group-hover:opacity-100">
                Book Now
              </button> */}
            </div>
          ))}
        </div>
      </div>

      {/* Consultation CTA */}
      <div className="px-4 md:px-32 py-16 mb-16 mt-16">
        <div className="border-2 border-gray-800 rounded-3xl w-full min-h-[25vh] p-8 md:p-12 text-center bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 animate-fade-in-up">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Not Sure Which Consultation to Book?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Let our experts guide you to the perfect session for your needs
            </p>
            <button className="bg-[#FFD400] hover:bg-[#FFD700] px-8 md:px-12 py-4 text-lg md:text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 text-gray-800">
              Let&apos;s Talk 💬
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

export default BookSession ;