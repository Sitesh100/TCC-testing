import TherapistsGrid from "@/components/modules/therapists";
import FilterAction from "@/components/modules/therapists/therapists-filter/filter-action";
import { getTherapists } from "@/lib/getTherapists";
import { ArrowUpAz } from "lucide-react";
type ITherapistPageProps = {

    searchParams: Promise<{
        search?: string;
        category?: string;
    }>;
};

const TherapistPage = async ({ searchParams, }: ITherapistPageProps) => {
    const category = await searchParams;


    const therapists = await getTherapists(category?.category as string);
    return (
        <div className="min-h-screen ">
            {/* Enhanced Header with Gradient */}
            <div className="relative pt-24 md:pt-[200px] bg-[#E5EEFF] md:pb-[84px]  overflow-hidden">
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
                            <ArrowUpAz />
                            <span className="text-accent font-medium text-[20px] md:text-[24px] mr-[13px]">
                                :
                            </span>

                            <div className="relative">
                                <FilterAction />

                            </div>
                        </div>
                    </div>
                </div>

                <TherapistsGrid filteredTherapists={therapists} />
            </div>





        </div>
    );
};

export default TherapistPage;
