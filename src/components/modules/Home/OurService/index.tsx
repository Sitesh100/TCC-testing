import { ourServices } from "@/constants";
import ServiceBox from "./ServiceBox";

const OurService = () => {
    return (
        <div className="max-w-full md:w-[1260px] w-[440px] md:px-0 px-4  mt-[18px] md:mt-14 mx-auto">
            <h1 className="text-center font-bold text-[20px] md:text-[50px] headingColor ">
                Our Services
            </h1>
            <p className="text-center headingColor leading-[12px] md:leading-[34px] tracking-[0.21px] text-[10px] md:text-[22px]">
                Here to support you with care, understanding, and <br /> guidance every step of the way.
            </p>
            <>
                <h1 className="text-center headingColor text-[18px] md:text-[33px] font-semibold pt-[20px] md:pt-[70px] pb-[20px] md:pb-[44px] ">
                    Individual Therapy
                </h1>
                <div className="flex md:items-center justify-center gap-[20px] md:gap-[54px]  ">
                    <ServiceBox data={ourServices[0]} />
                    <ServiceBox data={ourServices[1]} />
                </div>


                <div className="flex mt-5 md:mt-[54px]  justify-center md:items-center gap-[20px] md:gap-[54px]  ">

                    <ServiceBox data={ourServices[2]} />
                    <ServiceBox data={ourServices[3]} />
                </div>
                <div className="flex   mt-[20px] md:mt-[54px] md:max-w-full mx-auto max-w-[201px] justify-center">
                    <ServiceBox data={ourServices[4]} />
                </div>
            </>

        </div>
    );
};

export default OurService;