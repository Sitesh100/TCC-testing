interface IProps {
    text: string;
    number: number;
}

const colors = [
    "bg-[#F5FFE9]",
    "bg-[#D5F4FF]",
    "bg-[#FDFCEB]",
    "bg-[#DFFFF3]",
    "bg-[#FFE4E7]",
    "bg-[#E2FFE2]",
    "bg-[#E6E5FF]",
    "bg-[#FFE8D7]",
];

const CoreValueBox = ({ text, number }: IProps) => {
    const bgColor = colors[number] || "bg-white";
    return (
        <div
            className={` text-center  py-2 md:px-16 md:py-6 rounded-[10px] ${bgColor}`}
        >
            <h1 className="font-semibold text-[12px] md:text-[20px]">{text}</h1>
        </div>
    );
};

export default CoreValueBox;
