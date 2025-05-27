import Image from "next/image";

import { StaticImageData } from "next/image";

interface IProps {
    data: {
        name: string;
        designation: React.ReactNode;
        image: string | StaticImageData;
    };
}

const FounderImage = ({ data }: IProps) => {
    const { name, image, designation } = data;
    return (
        <div className="text-center max-w-full flex flex-col items-center justify-start  w-32 md:w-[220px]  md:min-h-[176px]">
            <Image
                src={image}
                alt=""
                className="md:w-[128px] object-center rounded-full w-[75.07px]  h-[75.07px] md:h-[128px]  "
            />
            <div className="mb-auto min-h-20  md:min-h-24">
                <h1 className="mt-2 md:mt-4 text-[12px] md:text-[18px] font-semibold">{name}</h1>
                <div className=" md:text-[12px] md:text-base text-xs font-semibold">{designation}</div>
            </div>
        </div>
    );
};

export default FounderImage;
