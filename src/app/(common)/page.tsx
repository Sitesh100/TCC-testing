import Approach from "@/components/modules/Home/Approach";
import Banner from "@/components/modules/Home/Banner/Banner";

import Compassion from "@/components/modules/Home/Banner/Compassion/Compassion";
import MobileBanner from "@/components/modules/Home/Banner/MobileBanner";
import BookASection from "@/components/modules/Home/BookASection";
import CoreValue from "@/components/modules/Home/CoreValue";
import Founder from "@/components/modules/Home/Founders";
import OrganizationalServices from "@/components/modules/Home/OrganizationalServices";
import OurService from "@/components/modules/Home/OurService";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "The Compassion Collaborative - Mental Health & Therapy Services in Bangladesh",
  description:
    "Leading mental health center in Bangladesh offering therapy, psychiatric consultations, psychological assessments, support groups, and organizational wellbeing services. Professional, compassionate care for individuals and organizations.",
  keywords:
    "mental health Bangladesh, therapy services, psychiatric consultation, psychological assessment, counseling, mental health center, support groups, organizational wellbeing, professional therapy Bangladesh",
  openGraph: {
    title:
      "The Compassion Collaborative - Mental Health & Therapy Services in Bangladesh",
    description:
      "Leading mental health center in Bangladesh offering therapy, psychiatric consultations, psychological assessments, support groups, and organizational wellbeing services. Professional, compassionate care for individuals and organizations.",
    type: "website",
    url: "https://thecompassioncollaborative.com",
    siteName: "The Compassion Collaborative",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Compassion Collaborative - Mental Health & Therapy Services in Bangladesh",
    description:
      "Leading mental health center in Bangladesh offering therapy, psychiatric consultations, psychological assessments, support groups, and organizational wellbeing services. Professional, compassionate care for individuals and organizations.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://thecompassioncollaborative.com",
  },
};

const HomePage = () => {
  return (
    <>
      <div className="hidden md:block">
        <Banner />
      </div>
      <div className="md:hidden">
        <MobileBanner />
      </div>
      <Compassion />
      <Approach />
      <CoreValue />
      <OurService />
      <OrganizationalServices />
      <Founder />
      <BookASection />
    </>
  );
};

export default HomePage;
