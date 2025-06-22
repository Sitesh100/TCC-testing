import { Button } from "@/components/ui/button";
import bannerImage from "@/assets/Home/Banner/bannerImage.png";
import bannerMessage from "@/assets/Home/Banner/Banner_Message.png";
import bannerShadow from "@/assets/Home/Banner/bannerShadow.png";
import Link from "next/link";
import Image from "next/image";


const MobileBanner = () => {
    return (
        <div className="bg-[rgba(209,242,255,0.50)] pt-24 relative">


            <div className="md:px-0 px-4 max-w-full md:w-[1260px]  w-[440px]  mx-auto">
                <div className=" flex flex-col ">
                    <div className="w-full text-[48px] font-bold text-left leading-[48px]">
                        <h1>{`We’re all a `} <br /> little tangled </h1>
                    </div>
                    <p className="text-[15px] text-[#636160] mt-[12px]">
                        Therapy isn’t just for tough times—it’s for growth, clarity, and
                        self-care. See us in person or online, individually or through your
                        workplace.
                    </p>
                </div>
                <div className="relative mt-[5px]">
                    <div className="flex justify-between  gap-[40px] ">
                        <div className=" gap-9 pt-4 pb-8 flex flex-col justify-between ">
                            <Link href="tel:+8801601884887">
                                <Button className=" text-black px-3 py-2 bg-[#FFD400] hover:bg-[#FFD400] text-sm font-semibold">
                                    Book a Session
                                </Button>
                            </Link>
                            <p className="font-bold text-[12px] ">
                                Accessible, <br /> Person-centered, <br /> and Transformative
                            </p>
                        </div>
                        <div className=" flex justify-end ">
                            <Image src={bannerImage} alt="" className="w-[130px] h-[130px]" />
                        </div>
                    </div>

                    <div className="absolute left-[120px] bottom-[80px] ">
                        <Image src={bannerMessage} alt="" className="w-[46px] h-[45px]" />
                    </div>
                </div>
                <div className="absolute bottom-0 right-[28%]">
                    <Image src={bannerShadow} alt="" className="w-[80px] h-[73px]" />
                </div>
            </div>
        </div>
    );
};

export default MobileBanner;
