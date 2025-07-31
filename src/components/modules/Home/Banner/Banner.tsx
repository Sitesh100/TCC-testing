import { Button } from '@/components/ui/button';
import Image from 'next/image';

import bannerImage from "@/assets/Home/Banner/bannerImage.png";
import bannerMessage from "@/assets/Home/Banner/Banner_Message.png";
import bannerShadow from "@/assets/Home/Banner/bannerShadow.png";
import Link from 'next/link';


const Banner = () => {
    return (
        <div className="bg-[rgba(209,242,255,0.50)] pt-48  ">


            <div className="flex gap-[52px] items-center  max-w-full w-[1260px]  mx-auto">
                <div className=" pb-7 mt-20 space-y-6 flex-1 ">
                    <h1 className="w-full  text-[70px] leading-[80px] font-bold" >{`We’re all a `}<br />
                        little tangled.</h1>

                    <p className=" text-[20px] text-[#636160]">
                        Therapy isn’t just for tough times—it’s for growth, <br /> clarity, and self-care. See us in person or online, <br /> individually or through your workplace.
                    </p>

                    <div>
                        <Link href="/confirm-book">
                            <Button className=" text-black  bg-[#FFD400] px-9 py-6 hover:bg-[#FFD400] rounded-[8px]  text-[20px] font-semibold">
                                Book a Session
                            </Button>
                        </Link>
                    </div>
                    <p className="font-bold text-xl ">
                        Accessible, Person-centered, <br /> and Transformative
                    </p>
                </div>

                <div className="flex-1  h-[580px]  relative ">
                    <div className="   flex justify-end ">
                        <Image src={bannerImage} alt="" className="w-[416px] mes-auto h-[474px]" />
                    </div>

                    <div className="absolute top-0 left-0  ">
                        <Image className="w-[86.846px] h-[84.082px]" src={bannerMessage} alt="" />
                    </div>
                    <div className=" absolute bottom-0 left-0">
                        <Image className="w-[276px] h-[253px]" src={bannerShadow} alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;