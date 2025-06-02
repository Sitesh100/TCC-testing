import { FC, JSX } from "react";

type CardIconBox = {
    icon?: JSX.Element;
    step?: string;
    text?: string;
};
const TCCHowToContactCardIconBox: FC<CardIconBox> = ({ icon, step, text }) => {
    return (
        <div className=" max-w-full md:h-[300px] w-full md:w-[300px] rounded-[8px] md:px-10 px-5 py-8 md:py-[46px] border border-black text-center flex flex-col justify-center items-center  transition-all duration-300  hover:-translate-y-2">
            <button className="mb-6 md:mb-12">
                {icon}
            </button>
            <p className="text-base font-normal mb-2.5 md:mb-[18px] text-[rgba(0, 0, 0, 1)]">
                {step}
            </p>
            <p className="text-black text-xl font-semibold leading-6">
                {text}
            </p>
        </div>
    );
};

export default TCCHowToContactCardIconBox;