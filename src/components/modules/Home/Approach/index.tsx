import Image from "next/image";
import left_top from "@/assets/Home/shape/left_top.png";
import left_down from "@/assets/Home/shape/left_down.png";
import right_top from "@/assets/Home/shape/right_top.png";
import right_top_ from "@/assets/Home/shape/right_top_.png";
import right_down from "@/assets/Home/shape/right_down.png";
import ApproachBox from "@/components/ui/core/ApproachBox";
import { TApproach } from "@/types";

export default async function Approach() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/data/approach.json`, {
        cache: "no-store",
    });

    const approachs: TApproach[] = await res.json();

    return (
        <div className="items-center relative max-w-full md:w-[1520px] w-[440px] md:px-0 px-4 mx-auto">
            <div className="pt-[25px] md:pt-[243px] pb-[30px] md:pb-[124px] max-w-full md:w-[1120px] mx-auto flex flex-col gap-[12px] md:gap-[32px] z-10">
                {approachs.map((data, idx) => (
                    <ApproachBox key={idx} data={data} />
                ))}
            </div>

            <div className="hidden md:block absolute left-0 top-8">
                <Image src={left_top} alt="" />
                <Image src={left_down} alt="" />
            </div>

            <div className="hidden md:block absolute right-0 top-0">
                <Image src={right_top} alt="" />
            </div>

            <div className="hidden md:block absolute right-0 bottom-0">
                <Image src={right_top_} alt="" />
                <Image src={right_down} alt="" />
            </div>
        </div>
    );
}
