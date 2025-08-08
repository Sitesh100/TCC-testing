import alone from "@/../public/assets/tccsst/never-alone.png";
import sessionsst from "@/../public/assets/tccsst/session.svg";
import chat from "@/../public/assets/tccsst/chat.svg";
import Image from "next/image";
import { Check } from "lucide-react";
import { HowToContact } from "@/components/shareds/HowToContact";
import { sstBenefits, sstfeatures } from "@/constants/tccsst";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Single Session Therapy (SST) - The Compassion Collaborative",
  description:
    "First in Bangladesh! Single Session Therapy provides immediate support in one focused session. Online and walk-in options available.",
  keywords:
    "single session therapy, SST, immediate therapy support, one-time therapy, crisis support, online therapy, walk-in therapy",
  openGraph: {
    title: "Single Session Therapy (SST) - The Compassion Collaborative",
    description:
      "First in Bangladesh! Single Session Therapy provides immediate support in one focused session. Online and walk-in options available.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Single Session Therapy (SST) - The Compassion Collaborative",
    description:
      "First in Bangladesh! Single Session Therapy provides immediate support in one focused session. Online and walk-in options available.",
  },
};
const TccSSTPage = () => {
  return (
    <>
      {/* Hero section */}
      <div className="hero w-full  bg-[#FFF9DA]  text-center pt-24 md:pt-[200px]  ">
        <div className="relative z-10 max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <h2 className="text-4xl md:text-[54px] font-bold md:leading-16 mb-5 md:mb-10 text-secondary">
            You&apos;re never <br />
            alone with us.
          </h2>
          <p className="text-sm text-accent  md:text-xl max-w-3xl mx-auto mb-5 md:mb-14 md:leading-6">
            At TCC, your mental well-being comes first—whether you seek personal
            healing, professional growth, or a healthier workplace.
          </p>
          <div className=" flex justify-center md:mt-16 -mb-[80px] rounded-[8px] overflow-hidden">
            <Image
              src={alone}
              width={616}
              height={350}
              alt="You're never alone with us"
              className="rounded-[8px] "
            />
          </div>
        </div>
      </div>

      {/* Single Session Therapy Section */}
      <div className="bg-white  md:pt-52 pt-28   overflow-x-hidden">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto flex flex-col lg:flex-row items-center gap-14 md:gap-32">
          <div className="flex-1">
            <h2 className="text-3xl md:text-[54px] md:leading-16  font-bold mb-5 md:mb-8 text-black">
              Single Session <br /> Therapy (SST)
            </h2>
            <div className="space-y-2 md:space-y-4 text-sm md:text-xl text-accent md:leading-6">
              <p>
                At The Compassion Collaborative (TCC), we are excited to be the
                first in Bangladesh to introduce{" "}
                <strong>Single Session Therapy (SST);</strong>  a globally
                recognized approach designed to provide impactful and effective
                support in just one session.
              </p>
              <p>
                Life doesn&apos;t wait, and neither should your mental health
                care. <strong>Single Session Therapy (SST)</strong> is a
                solution-focused, one-time therapy session designed to provide
                immediate support when you need it the most. Whether you&apos;re
                feeling overwhelmed, facing a difficult decision, or simply need
                a professional space to process your thoughts, our expert
                therapists are here to help.
              </p>
              <p>
                At The <strong>Compassion Collaborative (TCC)</strong>, we
                believe that a single, well-structured session can bring
                clarity, relief, and a sense of direction. SST is built on the
                idea that change can begin in just one session, equipping you
                with practical tools, insights, and coping strategies to
                navigate life&apos;s challenges.
              </p>
            </div>
          </div>
          <div className="">
            <Image
              src={sessionsst}
              width={420}
              height={478}
              alt="Single Session Therapy"
            />
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <section className="bg-[#FFD8F4]  py-10 md:py-20 mt-11 md:mt-[134px]    ">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto ">
          <h2 className="text-4xl md:text-[54px] text-center leading-12 md:leading-16 font-bold mb-8 md:mb-[54px]">
            Key Features <br className="block md:hidden" /> of SST
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
            {sstfeatures.map((feature, index) => (
              <div
                key={index}
                className="group py-3 md:py-6 min-h-[118px] md:min-h-[158px] flex flex-col items-center justify-center px-8 md:px-20 border border-black rounded-[8px] text-center transition-all duration-300 hover:-translate-y-2"
              >
                <h3 className="md:text-[28px] text-2xl font-semibold mb-1.5  md:mb-3 text-black leading-8 transition-colors">
                  {feature.title}
                </h3>
                <p className="md:text-xl text-sm text-accent leading-tight">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SST Section */}
      <section className="w-full mt-11  md:mt-[104px]  bg-[#fff]">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto flex flex-col lg:flex-row items-start gap-10  md:gap-36">
          <div className="shrink-0">
            <h2 className="text-3xl md:text-[64px] font-bold text-black leading-10 md:leading-20 ">
              Why Choose <br />
              <span>SST?</span>
            </h2>
          </div>

          <div className="flex-1">
            <ul className="md:space-y-4 space-y-2">
              {sstBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center ">
                    <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                  </div>
                  <span className="text-base md:text-2xl leading-7 md:leading-10 font-normal text-accent group-hover:text-gray-900 transition-colors">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonial/Quote Section */}
      <section className="bg-gradient-to-br mt-11 md:mt-[104px] from-[#b3ecff] to-[#80dfff] py-9 md:py-[70px]  text-center">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="flex justify-center mb-6 md:mb-8">
            <div>
              <Image
                src={chat}
                alt="chat"
                width={116}
                height={113}
                className="w-[86.85px] h-[84.085px] md:w-[150px] md:h-[150px] "
              />
            </div>
          </div>
          <p className=" text-xl md:text-[32px] font-semibold md:leading-11 text-black ">
            &quot;Experience the transformative power of focused mental health
            care with <br /> SST — a first in Bangladesh, brought to you by{" "}
            <br /> The Compassion Collaborative.&quot;
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="mt-11 max-w-full w-[1260px]  md:px-0 px-4 mx-auto text-center  ">
        <h2 className="text-3xl md:text-[36px] font-bold md:leading-11 text-black mb-5 md:mb-10">
          Book Single <br /> Session Therapy
        </h2>

        <div className="mb-8 md:mb-16">
          <div className="flex border-t md:px-20 border-t-black flex-col md:flex-row items-center py-3.5 md:py-7 justify-between gap-4 md:gap-8">
            <div className="md:text-left text-center  max-w-full w-[276px]">
              <h3 className="text-2xl font-semibold mb-3.5 md:mb-5 md:leading-8  text-black  transition-colors">
                Online Single Session Therapy
              </h3>
              <p className="text-[18px] text-gray-600">
                Join from the comfort of your home
              </p>
            </div>

            <Link href="/confirm-book">
              <Button
                variant="outline"
                className=" uppercase  px-5  md:px-9 cursor-pointer md:py-5 py-4 border border-black rounded-[8px]  text-xs md:text-base font-semibold"
              >
                Book Now
              </Button>
            </Link>
          </div>
          <div className="flex border-t md:px-20 border-t-black flex-col md:flex-row items-center py-3.5 md:py-7 justify-between gap-4 md:gap-8">
            <div className="md:text-left text-center  max-w-full w-[286px]">
              <h3 className="text-2xl font-semibold mb-3.5 md:mb-5 md:leading-8  text-black  transition-colors">
                Walk-in Single Session Therapy
              </h3>
              <p className="text-[18px] text-gray-600">
                No appointment? No problem! Simply walk in or schedule a session
                at your convenience
              </p>
            </div>

            <Link href="/confirm-book">
              <Button
                variant="outline"
                className=" uppercase  px-5 cursor-pointer md:px-9 md:py-5 py-4 border border-black rounded-[8px]  text-xs md:text-base font-semibold"
              >
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How to Contact */}
      <HowToContact bgColor="#FFE5D8" />
    </>
  );
};

export default TccSSTPage;
