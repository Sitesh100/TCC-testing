import {
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Assessment } from "@/types/assessment";

const BehavioralAssessmentsModal = ({ item }: { item: Assessment }) => {
    return (
        <DialogContent className="sm:max-w-[1260px]  md:px-40 md:py-16 mx-auto">
            <DialogHeader>
                <DialogTitle className="text-center md:max-w-sm  mx-auto md:text-3xl md:mb-12 font-semibold">{item?.title}</DialogTitle>
                <div className="max-h-96 overflow-y-auto">
                    {
                        item?.tools?.map((tool, i) => <div
                            className={`text-base md:text-lg py-6 text-black font-normal grid  items-center justify-center md:grid-cols-4 grid-cols-1 gap-4 md:gap-12 ${i !== item.tools.length - 1 ? "border-b border-black" : ""
                                }`}
                            key={i}
                        >

                            <h4  >
                                {tool.name}
                            </h4>
                            <p >
                                {tool.age_range}
                            </p>
                            <p>
                                {tool.duration?.assessment_tool_demonstration}
                            </p>
                            <p>
                                {tool.package_price}
                            </p>

                        </div>)
                    }
                </div>

            </DialogHeader>
        </DialogContent>
    );
};

export default BehavioralAssessmentsModal;
