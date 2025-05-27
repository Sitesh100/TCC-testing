import compassionImage from "@/assets/Home/compassionImage.png";
import Image from "next/image";
const Compassion = () => {
    return (
        <div className="  max-w-full md:w-[1260px] w-[440px] md:px-0 px-4 md:mb-8  mt-8 md:mt-[126px] mx-auto relative">
            <div className="flex md:flex-row flex-col-reverse gap-3 md:gap-[150px]">
                <div className="md:block flex justify-center md:flex-shrink-0 ">
                    <Image
                        src={compassionImage}
                        alt=""
                        className=" w-[150px] h-[178px] md:w-[450px]  md:h-[500px]  "
                    />
                </div>

                <div className="flex-1">
                    <h1 className="text-[24px]  hidden md:block text-[#231F20] leading-tight  md:text-[54px] text-center md:text-left font-bold">
                        What is <br />
                        The Compassion <br /> Collaborative?{" "}
                    </h1>
                    <h1 className="text-[20px] md:hidden block  text-[#231F20] leading-tight  md:text-[54px] text-center md:text-left font-bold">
                        What is <br />
                        The Compassion Collaborative?{" "}
                    </h1>
                    <p className="text-[#454545] md:block hidden text-[28px] mt-5 md:mt-[67px]  ">
                        At{" "}
                        <span className="font-bold">
                            The Compassion Collaborative (TCC)
                        </span>{" "}
                        ,we <br />believe that mental health care should be <br />
                        <span className="font-bold">
                            accessible, person-centered, and <br /> transformative.
                        </span>{" "}
                        Our approach ensures that  <br /> support is available when and where you need it.
                    </p>
                    {/* For Mobile */}

                    <p className="text-[#454545] text-center leading-normal block md:hidden text-xs md:text-[28px] mt-6 md:mt-[67px]  ">
                        At{" "}
                        <span className="font-bold">
                            The Compassion Collaborative (TCC),
                        </span>{" "}
                        we <br /> believe that mental health care should be <br />
                        <span className="font-bold">
                            accessible, person-centered, and transformative.
                        </span>{" "} <br />

                        Our approach ensures that support is available when and where you need it.
                    </p>


                </div>
            </div>

            {/* Water mark in mobile device */}
            <div className="absolute -bottom-5 left-0 md:hidden">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="60"
                    height="170"
                    viewBox="0 0 55 168"
                    fill="none"
                >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M-29 168C17.3919 168 55 130.392 55 84L-29 84V168Z"
                        fill="#FFF9DA"
                    />
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M-29 0C17.3919 0 55 37.6081 55 84L-29 84V0Z"
                        fill="#FFF9DA"
                    />
                </svg>
            </div>
            <div className="absolute bottom-0 right-0 md:hidden">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="74"
                    height="84"
                    viewBox="0 0 84 84"
                    fill="none"
                >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M84 84C37.6081 84 0 46.3919 0 0L84 0V84Z"
                        fill="#FFF7CF"
                    />
                </svg>
            </div>
        </div>
    );
};

export default Compassion;
