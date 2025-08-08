import Image from "next/image";
import constants from "@/../public/assets/psychiatricConsultations/consultant.png";
import { HowToContact } from "@/components/shareds/HowToContact";
import { benefits } from "@/constants/psychiatricConsultation";
import CheckBoxList from "@/components/ui/core/checkbox-list";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Compassionate Psychiatric Consultations - The Compassion Collaborative",
  description:
    "Professional psychiatric consultations in a compassionate, non-judgmental environment. Personalized care for individuals of all ages with experienced psychiatrists.",
  keywords:
    "psychiatric consultation, psychiatrist, mental health diagnosis, medication management, psychiatric assessment, compassionate care",
  openGraph: {
    title:
      "Compassionate Psychiatric Consultations - The Compassion Collaborative",
    description:
      "Professional psychiatric consultations in a compassionate, non-judgmental environment. Personalized care for individuals of all ages with experienced psychiatrists.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Compassionate Psychiatric Consultations - The Compassion Collaborative",
    description:
      "Professional psychiatric consultations in a compassionate, non-judgmental environment. Personalized care for individuals of all ages with experienced psychiatrists.",
  },
};

const PsychiatricConsultationPage = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <div className="bg-[#E6FFDA]  text-center pt-24 md:pt-[200px]  ">
        <div className="   max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <div className="text-center mb-10 space-y-3 md:space-y-6 flex items-center justify-center flex-col ">
            <h1 className="text-3xl md:text-[54px]  font-bold md:leading-16">
              Compassionate Psychiatric <br /> Consultations
            </h1>

            <p className="text-sm md:text-xl text-secondary md:leading-6 max-w-5xl mx-auto ">
              At The Compassion Collaborative, we provide psychiatric
              consultations in a compassionate and non-judgmental environment.
              Understanding the stigma often associated with mental health in
              our culture, we focus on creating a safe space where you are heard
              and respected.
            </p>
            <p className="text-sm md:text-xl text-secondary md:leading-6 max-w-5xl mx-auto">
              At The Compassion Collaborative (TCC), our experienced
              psychiatrists provide personalized, holistic care for individuals
              of all ages. Each 30-minute consultation includes a thorough
              assessment, open discussion, and collaborative treatment planning.
              Beyond medication, we focus on overall well-being to address both
              psychological and medical needs for optimal
            </p>
          </div>

          <div className=" flex justify-center mt-8 md:mt-16 -mb-28 md:-mb-[220px] rounded-[8px] overflow-hidden">
            <Image
              src={constants}
              width={616}
              height={350}
              alt="You're never alone with us"
              className="rounded-[8px] "
            />
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <CheckBoxList.Wrap className="mb-16 md:mb-28">
        <div className="   rounded-lg max-w-full w-[1260px]  md:px-0 px-4 mx-auto pt-40 md:pt-80 flex flex-col md:flex-row items-start gap-11 md:justify-between">
          <CheckBoxList.Title
            title="Why Choose Our"
            subtitle="Psychiatrists"
          ></CheckBoxList.Title>

          <CheckBoxList items={benefits} />
        </div>
      </CheckBoxList.Wrap>

      {/* How to Contact */}
      <HowToContact bgColor="#CFF2FF" />
    </div>
  );
};

export default PsychiatricConsultationPage;
