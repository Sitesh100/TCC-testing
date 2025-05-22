
import coreValueImage from "@/assets/Home/coreImage.svg";
import CoreValueBox from "./CoreValueBox";
import Image from "next/image";
import { CoreValueList } from "@/constants/corevalue";
const CoreValue = () => {

    return (
        <div className="bg-[#FFD400]  pt-5 md:pt-[93px] ">
            <div className=" max-w-full md:w-[1260px] w-[440px] md:px-0 px-4  mx-auto">
                <h1 className="text-center text-[#231F20] tracking-tighter font-bold md:mb-[10px] md:leading-[52px] text-[20px] md:text-[50px]">
                    Our Core Values        </h1>
                <p className="text-[10px] md:text-[22px] text-[#231F20] text-center md:leading-[34px] tracking-tight">
                    The values that define our mission and guide approach
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 mx-auto mt-[10px]  md:mt-[58px] gap-[10px] md:gap-[24px] ">
                    {CoreValueList.map((text, idx) => (
                        <CoreValueBox key={idx} text={text} number={idx} />
                    ))}
                </div>
                <div className="flex items-center justify-center mt-[10px] md:mt-7">
                    <Image
                        src={coreValueImage}
                        alt=""
                        className="w-[164.481px] md:w-[400px] h-[89.423px] md:h-[178.041px] "
                    />
                </div>
            </div>
        </div>
    );
};

export default CoreValue;
