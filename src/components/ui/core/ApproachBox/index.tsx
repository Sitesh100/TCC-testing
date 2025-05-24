import { TApproach } from "@/types";

interface IProps {
    data: TApproach;
}
const ApproachBox = ({ data }: IProps) => {
    const { title, desc } = data;
    return (
        <div className=" border-[hsla(196,100%,47%,0.23)] border-[1px] rounded-[12px] md:rounded-[24px] px-[20px]  md:px-[54px] py-[16px] md:pt-[22px] md:pb-[60px] hover:bg-[hsla(196,100%,47%,0.23)] transition-all duration-700">
            <h1 className=" text-center font-bold text-[18px] md:text-[28px] text-[#0B0F10] hover:headingColor">
                {title}
            </h1>
            <p className=" leading-[14px] md:leading-6 w-auto md:w-auto mt-[20px] text-[10px] md:text-[20px] text-[#636160] hover:textColor">
                {desc}
            </p>
        </div>
    );
};

export default ApproachBox;