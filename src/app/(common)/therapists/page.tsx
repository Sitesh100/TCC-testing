import { Suspense } from "react";
import TherapistsGrid from "@/components/modules/therapists";
import FilterAction from "@/components/modules/therapists/therapists-filter/filter-action";
import { getTherapists } from "@/lib/getTherapists";
import { ArrowDownUp } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose a Therapist - The Compassion Collaborative",
  description:
    "Find and book sessions with qualified therapists at The Compassion Collaborative. Virtual and in-person therapy sessions available with experienced mental health professionals.",
  keywords:
    "find therapist, book therapist, mental health professionals, therapy booking, qualified therapists, virtual therapy, in-person therapy",
  openGraph: {
    title: "Choose a Therapist - The Compassion Collaborative",
    description:
      "Find and book sessions with qualified therapists at The Compassion Collaborative. Virtual and in-person therapy sessions available with experienced mental health professionals.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Choose a Therapist - The Compassion Collaborative",
    description:
      "Find and book sessions with qualified therapists at The Compassion Collaborative. Virtual and in-person therapy sessions available with experienced mental health professionals.",
  },
};

type ITherapistPageProps = {
  searchParams: Promise<{
    search?: string;
    category?: string;
  }>;
};

const TherapistsLoading = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8 mb-20">
    {[...Array(6)].map((_, index) => (
      <div
        key={index}
        className="bg-white rounded-lg shadow-sm border border-gray-100 w-full max-w-[362px] mx-auto h-[495px] px-2 py-2 sm:px-4 sm:py-[17px] animate-pulse"
      >
        <div className="bg-gray-200 rounded-[8px] w-full h-0 pb-[65%] mb-[20px]"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3 mx-auto"></div>
          <div className="grid grid-cols-2 gap-4 mt-5">
            <div className="h-8 bg-gray-200 rounded-[24px]"></div>
            <div className="h-8 bg-gray-200 rounded-[24px]"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded-[8px] mt-5"></div>
        </div>
      </div>
    ))}
  </div>
);

// Therapists content component
const TherapistsContent = async ({ category }: { category?: string }) => {
  const therapists = await getTherapists(category);

  if (therapists.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No therapists found.</p>
      </div>
    );
  }

  return <TherapistsGrid filteredTherapists={therapists} />;
};

const TherapistPage = async ({ searchParams }: ITherapistPageProps) => {
  const params = await searchParams;
  const category = params?.category;

  return (
    <div className="min-h-screen">
      <div className="relative pt-24 md:pt-[200px] bg-[#E5EEFF] md:pb-[84px] overflow-hidden">
        <div className="relative z-10 max-w-full w-[1260px] md:pb-0 pb-[40px] md:px-0 px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-[54px] font-bold text-secondary md:mb-4 mb-1 leading-tight">
            Choose a Therapist
          </h1>
          <p className="text-base md:text-2xl text-secondary mx-auto leading-tight max-w-2xl">
            Book a virtual session with any therapist from anywhere, or visit us
            in person.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="md:mb-12 mb-8">
          <div className="flex flex-col items-start md:items-center sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center justify-center">
              <span className="text-accent font-semibold text-base md:text-[24px]">
                Sort
              </span>
              <ArrowDownUp />
              <span className="text-accent font-medium text-[20px] md:text-[24px] mr-[13px]">
                :
              </span>
              <div className="relative">
                <FilterAction />
              </div>
            </div>
          </div>
        </div>

        <Suspense fallback={<TherapistsLoading />}>
          <TherapistsContent category={category} />
        </Suspense>
      </div>
    </div>
  );
};

export default TherapistPage;
