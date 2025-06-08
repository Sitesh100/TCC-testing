"use client";

import AssessmentsCard from "@/components/ui/core/TCC_Card/assessments-card";
import { useAssessments } from "@/hooks/useAssessments";
import { Assessment } from "@/types/assessment";

const BehavioralAssessments = () => {
    const assessments = useAssessments()
    console.log(assessments, "data")

    return (
        <>

            {/* Cards Section */}
            <div className='bg-gradient-to-b from-gray-50 to-white'>
                <div className='  pt-12 md:pt-[64px] mb-[134px] md:mb-64  max-w-full w-[1260px]  md:px-0 px-4 mx-auto'>
                    <h2 className=' mb-[54px] md:mb-16  text-center text-3xl lg:text-[54px] md:leading-16  font-bold text-black animate-fade-in-up'>
                        Psychological & <br /> Behavioral Assessments

                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6  justify-items-center md:px-0 px-6">
                        {assessments?.map((item: Assessment, index) => (
                            <AssessmentsCard key={index} text={item.title} bgColor={item.bgColor} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </>

    );
};

export default BehavioralAssessments;  