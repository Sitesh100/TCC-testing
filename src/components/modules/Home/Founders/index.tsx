"use client"
import "./Founder.css";

import founder1 from "@/assets/Home/founders/f1.webp";
import founder2 from "@/assets/Home/founders/f2.webp";
import founder3 from "@/assets/Home/founders/f3.webp";
import founder4 from "@/assets/Home/founders/f4.webp";
import founder5 from "@/assets/Home/founders/f5.webp";
import FounderBox from "./FounderBox";
import { useState } from "react";
const founders = [
    { name: "Yeshim Iqbal", designation: <p>Co-Founder & Chief Executive Officer</p>, image: founder1 },
    { name: "Rubina Jahan", designation: <p>Co-Founder & <br /> Chief Executive Officer</p>, image: founder2 },
    { name: "Arun Das", designation: <p>Co-Founder & <br /> Chief Operating Officer</p>, image: founder3 },
    { name: "Aysha Siddika", designation: <p>Co-Founder & <br /> Chief Relationship Officer</p>, image: founder4 },
    { name: "Ashik Abdullah", designation: <p>Co-Founder & <br /> Chief Marketing Officer</p>, image: founder5 },
];

const Founder = () => {

    const [show, setShow] = useState(false)

    return (
        <div className=" mt-[48px] mb-9 md:my-[132px] max-w-full md:w-[1260px]  w-[440px] md:px-0 px-4  mx-auto  ">
            <div className="relative  rounded-lg p-[2px]">
                <div className="absolute inset-0 rounded-[12px] md:rounded-[24px] bg-gradient-to-r from-[#00ADEE] to-[#FFD400]"></div>

                <div className="relative  bg-white  rounded-[12px] md:rounded-[24px] p-[1px]">
                    <div className="bg-[#FCF0B4]  max-w-32 md:max-w-[300px] h-[24px] md:h-[54px] rounded-md mx-auto mt-[13px] md:mt-[71px] flex justify-center items-center">
                        <button onClick={() => setShow(!show)} className="font-bold text-[12px] md:text-[24px] md:px-[53px] py-[12px]">
                            Core Team
                        </button>
                    </div>
                    <div className="mt-[11px] md:mt-[24px] md:mb-[30px] text-center">
                        <p className="text-[12px] md:text-[26px] font-normal">
                            Meet the minds behind
                        </p>
                        <p className="gradient-text text-[16px] md:text-[32px] font-bold leading-normal">
                            The Compassion Collaborative
                        </p>
                    </div>
                    <div className={`transition-all duration-500 ${show
                        ? "opacity-100  mt-[18px]  md:mt-[72px] translate-y-0 "
                        : "opacity-0 -translate-y-5 max-h-0 overflow-hidden"
                        }  px-[5px] md:mb-[72px] mb-[20px] md:px-20`}>
                        <div className="flex flex-wrap  items-center justify-center gap-2 md:gap-10 ">
                            <FounderBox data={founders[1]} />
                            <FounderBox data={founders[2]} />
                            <FounderBox data={founders[4]} />
                            <FounderBox data={founders[3]} />
                        </div>
                        <div className="flex items-center   flex-wrap justify-center gap-2 md:gap-16  md:mt-[46px]">

                        </div>
                    </div>

                    {/* For Mobile device */}
                    {/* <div className="md:hidden  mt-[22px] mb-[16px]">
            <div className="mx-[65px] flex items-center justify-center gap-[63px]">
              <FounderImage data={founders[0]} />
              <FounderImage data={founders[1]} />
            </div>
            <div className="mx-[90px] flex items-center justify-center gap-[63px] mt-[20px]">
              <FounderImage data={founders[2]} />
              <FounderImage data={founders[3]} />
            </div>
            <div className=" flex items-center justify-center  mt-[20px]">
              <FounderImage data={founders[4]} />
            </div>
          </div> */}
                </div>
            </div>
        </div>
    );
};

export default Founder;
