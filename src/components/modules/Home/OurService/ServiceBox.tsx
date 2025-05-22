
import { TService } from "@/types";


interface IProps {
    data: TService;
}
const ServiceBox = ({ data }: IProps) => {
    const { title, desc, bgColor } = data;
    return (
        <div
            className={` md:w-[480px] flex-1 md:flex-initial min-h-[200px] md:h-[365px]  rounded-[12px] md:rounded-[24px] pb-[14px] pt-[14px] md:pt-[48px] md:pb-[10px] px-[14px] md:px-[36px]`}
            style={{ backgroundColor: bgColor }}
        >
            <h1 className="headingColor text-left md:text-center  md:tracking-wide tracking-normal
 font-bold text-[16px] md:text-[22px]  md:w-[240px] mx-auto">
                {title}
            </h1>
            <div className="  text-sm md:text-[18px] mx-auto leading-[14px] md:leading-[34px]  md:text-center mt-[5px] md:mt-auto ">
                {desc}
            </div>
        </div>
    );
};

export default ServiceBox;
