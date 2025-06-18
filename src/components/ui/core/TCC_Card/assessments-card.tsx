import { FC } from "react";
import { Button } from "../../button";
import BehavioralAssessmentsModal from "@/components/modules/psychological-assessments/BehavioralAssessmentsModal";
import { Dialog, DialogTrigger } from "../../dialog";
import { Assessment } from "@/types/assessment";

interface CardProps {
    item: Assessment;
    bgColor: string;
    index: number;
}

const AssessmentsCard: FC<CardProps> = ({ item, bgColor, index }) => {
    return (
        <>

            <div
                className="group md:px-8 px-3.5 py-[30px] rounded-[8px] text-black w-full  flex flex-col gap-9 justify-between  transition-all duration-500 cursor-pointer    hover:-translate-y-2 animate-fade-in-up"
                style={{
                    backgroundColor: bgColor,
                    animationDelay: `${index * 100}ms`
                }}
            >
                <div className="h-full flex items-center justify-center ">
                    <h4 className="text-xl   content-center leading-6 text-center font-semibold text-gray-800  group-hover:text-gray-900 transition-colors duration-300">
                        {item?.title}
                    </h4>

                </div>
                <Dialog>


                    <DialogTrigger asChild>
                        <Button variant="link" className="relative underline text-xl font-semibold text-black transition-all duration-300  overflow-hidden">
                            View More
                        </Button>
                    </DialogTrigger>
                    <BehavioralAssessmentsModal item={item} />
                </Dialog>
            </div>


        </>
    );
};

export default AssessmentsCard




