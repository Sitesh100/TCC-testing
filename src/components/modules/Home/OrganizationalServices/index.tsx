import { organizationalServices } from "@/constants";
import OrgServiceBox from "./OrgServiceBox";

const OrganizationalServices = () => {
    return (
        <div className="mt-[45px] max-w-full md:w-[1260px] w-[440px] md:px-0 px-4  mx-auto md:mt-[154px]">
            {" "}
            <h1 className="text-center headingColor text-[18px] md:text-[33px] font-semibold  ">
                Organizational Services
            </h1>
            <p className="text-center  text-[16px] md:text-[18px]">
                We collaborate with organizations to create healthy workplaces through:
            </p>

            <div className="flex mt-[37px] md:mt-[44px] items-center justify-center gap-[20px] md:gap-[54px]  ">
                <OrgServiceBox data={organizationalServices[0]} />
                <OrgServiceBox data={organizationalServices[1]} />

            </div>
            <div className="flex items-center justify-center mt-[20px] md:mt-[54px]">

                <div className="flex items-center gap-[20px] md:gap-[54px]  ">
                    <OrgServiceBox data={organizationalServices[2]} />
                    <OrgServiceBox data={organizationalServices[3]} />
                </div>
            </div>
        </div>
    );
};

export default OrganizationalServices;
