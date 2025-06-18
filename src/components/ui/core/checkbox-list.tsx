import { Check } from "lucide-react";
import React from "react";

// Types
type CheckBoxListProps = {
    items: string[];
};

type TitleProps = {
    title: string;
    subtitle: string;
};

type WrapProps = {
    children: React.ReactNode;
    className?: string;
};

// Main list component
const CheckBoxList = ({ items }: CheckBoxListProps) => {
    return (
        <ul className="md:space-y-6 flex-1 space-y-2">
            {items.map((item, index) => (
                <li key={index} className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 md:w-6 w-4 h-4 md:h-6 rounded-full bg-[#179637] flex items-center md:mt-3 justify-center">
                        <Check className="md:w-7 w-5 h-5 md:h-7 text-white" />
                    </div>
                    <span className="text-base md:text-3xl leading-7 md:leading-10 font-normal text-accent group-hover:text-gray-900 transition-colors">
                        {item}
                    </span>
                </li>
            ))}
        </ul>
    );
};

CheckBoxList.displayName = "CheckBoxList";

const CheckBoxListTitle = ({ title, subtitle }: TitleProps) => (
    <h2 className="text-3xl flex-1 md:text-[44px] font-bold text-secondary  leading-[5vh] md:leading-16">
        {title} <br />
        <span className=" md:text-[64px] text-4xl">{subtitle}?</span>
    </h2>
);
CheckBoxListTitle.displayName = "CheckBoxList.Title";

const CheckBoxListWrap = ({ children, className }: WrapProps) => (
    <div className={`bg-[#FFF] ${className}`}>{children}</div>
);
CheckBoxListWrap.displayName = "CheckBoxList.Wrap";

CheckBoxList.Title = CheckBoxListTitle;
CheckBoxList.Wrap = CheckBoxListWrap;

export default CheckBoxList;
