import Image from 'next/image';
import React from 'react';
import { MoveRight } from 'lucide-react';

interface HowToContactProps {
  bgColor: string;
}

export const HowToContact: React.FC<HowToContactProps> = ({ bgColor }) => {
  return (
    <div className="w-full py-20 px-[8vw] relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-10 left-20 w-32 h-32 rounded-full bg-gray-400"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-gray-400"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-gray-400"></div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-[42px] md:text-[54px] font-bold mb-2 leading-tight">
            How to <span className=" bg-gradient-to-r from-blue-500 to-blue-800 bg-clip-text text-transparent">Contact</span>?
          </h2>
          <p className="text-[18px] md:text-[20px] text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Have questions or ready to book? We&apos;re here for you. No commitments, no pressure—just support when you need it. 
            <span className="font-semibold text-gray-900"> Reach out today.</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12">
          {/* Step 1 */}
          <div className="group relative">
            <div className="border-2 border-gray-200 hover:border-blue-300 rounded-2xl p-8 w-full max-w-[320px] h-[280px] text-center flex flex-col justify-center items-center shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-2">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-blue-100 rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Image
                  src="/assets/world.png"
                  alt='world'
                  width={80}
                  height={80}
                  className="relative z-10 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="bg-black text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                STEP 01
              </div>
              <p className="text-gray-700 text-[18px] font-semibold leading-relaxed">
                Visit our website to learn more about our services
              </p>
            </div>
          </div>

          {/* Arrow 1 */}
          <div className="hidden lg:block transition-colors duration-300">
            <MoveRight size={50} className="animate-pulse"/>
          </div>

          {/* Step 2 */}
          <div className="group relative">
            <div className="border-2 border-gray-200 hover:border-green-300 rounded-2xl p-8 w-full max-w-[320px] h-[280px] flex flex-col justify-center items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-2">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-green-100 rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Image
                  src="/assets/calender.png"
                  alt='calender'
                  width={70}
                  height={70}
                  className="relative z-10 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="bg-black text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                STEP 02
              </div>
              <p className="text-gray-700 text-[18px] font-semibold leading-relaxed">
                Book your preferred therapist online based on availability
              </p>
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="hidden lg:block transition-colors duration-300">
            <MoveRight size={50} className="animate-pulse"/>
          </div>

          {/* Step 3 */}
          <div className="group relative">
            <div className="border-2 border-gray-200 hover:border-yellow-300 rounded-2xl p-8 w-full max-w-[320px] h-[280px] flex flex-col justify-center items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-2">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-yellow-100 rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Image
                  src="/assets/payment.png"
                  alt='payment'
                  width={80}
                  height={80}
                  className="relative z-10 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="bg-black text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                STEP 03
              </div>
              <p className="text-gray-700 text-[18px] font-semibold leading-relaxed">
                Flexible payment options for your convenience
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};