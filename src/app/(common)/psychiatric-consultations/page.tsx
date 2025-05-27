import React from 'react';
import Image from 'next/image';
import constants from '@/../public/assets/consultant.png';
import { CheckCircle2, HeartPulse, Shield, Users, Brain } from 'lucide-react';
import { HowToContact } from '@/components/shareds/HowToContact';

const PsychiatricConsultationPage = () => {
  const benefits = [
    {
      icon: <HeartPulse className="w-8 h-8" />,
      title: "Skilled Professionals",
      description: "Psychiatrists with years of expertise and specialized training"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe Environment",
      description: "Understanding and respect in a stigma-free space"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Compassionate Care",
      description: "Empathetic approach tailored to your unique needs"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Holistic Approach",
      description: "Coordinated care addressing all aspects of well-being"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#E6FFDA] to-[#D0F5BA] h-[100vh] w-full px-[8vw] pt-32 pb-20 relative ">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-lime-200/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-10 flex items-center justify-center flex-col mt-5">
            <h1 className="text-[36px] md:text-[54px] max-w-2xl font-bold mb-6 leading-tight">
              Compassionate <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Psychiatric Consultations</span>
            </h1>
           
            <p className="text-[18px] md:text-[22px] text-gray-800 leading-relaxed max-w-5xl mx-auto mb-6">
              At The Compassion Collaborative, we provide psychiatric consultations in a compassionate and non-judgmental environment.
              Understanding the stigma often associated with mental health in our culture, we focus on creating a safe space where you are heard and respected.
            </p>
            <p className="text-[18px] md:text-[22px] text-gray-800 leading-relaxed max-w-5xl mx-auto">
              Our experienced psychiatrists provide personalized, holistic care for individuals of all ages.
              Each <strong className="text-green-700">30-minute consultation</strong> includes thorough assessment, open discussion, and collaborative treatment planning.
            </p>
          </div>

          <div className="flex justify-center mt-6">
            <div className="relative">
              <Image
                src={constants}
                alt="Psychiatric Consultation"
                width={700}
                height={400}
                
              />
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="pt-80 pb-20 px-[8vw] bg-white ">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[48px] font-bold text-gray-800 mb-4">
              Why Choose Our <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Psychiatric Care?</span>
            </h2>
            <p className="text-[18px] text-gray-600 max-w-3xl mx-auto">
              We go beyond medication management to address your complete psychological and medical needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl border-2 border-gray-100 hover:border-green-200 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-6 text-white transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-[22px] font-semibold mb-3 text-gray-800 group-hover:text-green-600 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-[16px] text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Treatment Approach Section */}
      <div className="py-20 px-[8vw] bg-gradient-to-br from-[#F0FFF0] to-[#E0FFE6]">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-xl border-2 border-green-100">
            <h2 className="text-[28px] md:text-[40px] font-bold text-gray-800 mb-8 text-center">
              Our Comprehensive Treatment Approach
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 mt-1 flex items-center justify-center">
                    <CheckCircle2 className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-semibold text-gray-800">Initial Assessment</h4>
                    <p className="text-[16px] text-gray-600">Thorough evaluation of your mental health history and current concerns</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 mt-1 flex items-center justify-center">
                    <CheckCircle2 className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-semibold text-gray-800">Personalized Planning</h4>
                    <p className="text-[16px] text-gray-600">Collaborative development of a treatment plan tailored to your needs</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 mt-1 flex items-center justify-center">
                    <CheckCircle2 className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-semibold text-gray-800">Medication Management</h4>
                    <p className="text-[16px] text-gray-600">When appropriate, careful prescription and monitoring of medications</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 mt-1 flex items-center justify-center">
                    <CheckCircle2 className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-semibold text-gray-800">Ongoing Support</h4>
                    <p className="text-[16px] text-gray-600">Regular follow-ups to monitor progress and adjust treatment as needed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How to Contact */}
      <HowToContact bgColor='#CFF2FF' />
    </div>
  );
};

export default PsychiatricConsultationPage;