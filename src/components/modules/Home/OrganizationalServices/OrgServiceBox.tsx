import { TOrganizationalService } from "@/types";

interface IProps {
    data: TOrganizationalService;
}
const OrgServiceBox = ({ data }: IProps) => {
    const { title, bgColor } = data;
    return (
        <div
            className="md:w-[460px] w-full md:h-auto h-14  rounded-[8px] md:rounded-[12px]  flex items-center justify-center py-3 md:py-[29px] px-2 md:px-[96px] "
            style={{ backgroundColor: bgColor }}
        >
            <p className="  text-black text-center text-[10px] md:text-[24px] font-semibold leading-normal ">
                {title}
            </p>
        </div>
    );
};

export default OrgServiceBox;
