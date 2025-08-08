import React from "react";
import { ConfusionForm } from "@/components/modules/confusion/confusion-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Need Help Choosing? - The Compassion Collaborative",
  description:
    "Uncertain about the right mental health consultation? Let our experts guide you to the perfect therapy session for your specific needs.",
  keywords:
    "therapy guidance, mental health consultation help, choose therapy type, therapy recommendation",
  openGraph: {
    title: "Need Help Choosing? - The Compassion Collaborative",
    description:
      "Uncertain about the right mental health consultation? Let our experts guide you to the perfect therapy session for your specific needs.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Need Help Choosing? - The Compassion Collaborative",
    description:
      "Uncertain about the right mental health consultation? Let our experts guide you to the perfect therapy session for your specific needs.",
  },
};

const Confusion = () => {
  return (
    <div className="min-h-screen">
      <div className="relative pt-24 md:pt-[200px] bg-[#E5EEFF] md:pb-[84px]  overflow-hidden">
        <div className="relative z-10 max-w-full w-[1260px] md:pb-0 pb-[40px] md:px-0 px-4 mx-auto text-center">
          <h1 className="text-2xl md:text-[54px] font-bold text-secondary md:mb-4 mb-1 leading-tight">
            Need Help Choosing?
          </h1>
          <p className="text-base md:text-2xl text-secondary mx-auto leading-tight max-w-2xl">
            Uncertain About the Right Consultation?
            <br /> We&apos;ll Guide You!
          </p>
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-lg shadow-sm border border-secondary py-11 px-[16px] md:p-24 w-full max-w-4xl md:mx-auto  mt-11 md:mt-16 mb-20">
        <h3 className="text-[34px] font-bold text-center mb-6 max-w-xs md:max-w-2xl leading-tight">
          Fill up the information
        </h3>
        <ConfusionForm />
      </div>
    </div>
  );
};

export default Confusion;
