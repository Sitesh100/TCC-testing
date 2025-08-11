import logoImage from "@/assets/logo/tcclogo.svg";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <>
            <div className="bg-[#FFD400]  lg:block hidden pt-20 pb-28 ">
                <div className=" max-w-full w-[1260px]  mx-auto  gap-[100px]  grid grid-cols-4  ">
                    <div className="col-span-1">
                        <Image src={logoImage} alt="" className="w-[220px] " />
                        <p className="mt-8 text-sm font-normal text-[#231F20]">
                            At TCC, your mental well-being comes <br /> first—whether you seek
                            personal <br /> healing, professional growth, or a <br /> healthier
                            workplace.
                        </p>
                    </div>

                    <div>
                        <h1 className="text-[20px] font-bold ">Contact</h1>
                        <div className="mt-[17px] text-base font-normal space-y-2 text-[16px]">
                            <p >
                                <span className="font-semibold">Phone</span> : <Link href="tel:+8801601884887">+8801601884887</Link>
                            </p>
                            <p>
                                <span className="font-semibold">Email</span> : <Link href="mailto:info@tccbd.org">info@tccbd.org</Link>
                            </p>
                            <p>House B/162, Road 23, Mohakhali DOHS, Dhaka</p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-[20px] font-bold ">Policies</h1>
                        <div className="mt-[17px] text-base font-normal space-y-2 text-[16px]">
                            <ul>
                                <li>
                                    <Link href="/privacy-policy">
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms-and-conditions">
                                        Terms & Conditions
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/refund-policy">
                                        Refund Policy
                                    </Link>
                                </li>
                            </ul>

                        </div>
                    </div>

                    <div>
                        <h1 className="text-[20px] font-bold ">Follow Us</h1>
                        <div className="mt-2">
                            <ul className="flex items-center gap-2">
                                <Link href="https://www.instagram.com/the.compassion.collaborative" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Instagram size={16} />
                                    </li>
                                </Link>
                                <Link href="https://www.facebook.com/profile.php?id=61573594563267" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Facebook size={16} />
                                    </li>
                                </Link>

                                <Link href="#" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Youtube size={16} />
                                    </li>
                                </Link>
                                <Link href="#" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Twitter size={16} />
                                    </li>
                                </Link>
                            </ul>

                        </div>
                        <p className="headingColor text-[16px] mt-[35px]">
                            Developed by <Link href="https://brandandvisual.com/">Brand & Visual</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Mobile Footer */}
            <div className=" lg:hidden bg-[#FFD400] flex justify-center md:px-0 px-4  pt-[24px] pb-4 headingColor">
                <div className="flex flex-col items-center">
                    <Image src={logoImage} alt="" className="w-[220px] " />
                    <p className="mt-[11px]  text-[14px] text-center text-[#231F20] capitalize">
                        At tcc, your mental well-being comes first whether you seek personal healing, professional growth, or a healthier workplace.
                    </p>
                    <div className="flex flex-col md:gap-[10px] mt-[15px] ">
                        <div className="w-full flex flex-col items-center ">
                            <h1 className="text-[18px] font-bold text-center">Contact</h1>
                            <p className=" mt-2 text-sm">
                                <span className="font-bold">Phone:</span>  <Link href="tel:+8801601884887">+8801601884887</Link>
                            </p>
                            <p className="text-sm mt-[3px]">
                                <span className="font-bold ">Email:</span>  <Link href="mailto:info@tccbd.org">info@tccbd.org</Link>
                            </p>
                            <p className="text-sm  mt-[3px]">House B/162, Road 23, <br />
                                Mohakhali DOHS, Dhaka</p>
                        </div>
                        <div className="flex flex-col md:gap-[10px] mt-[15px] ">
                            <h1 className="text-[18px] font-bold text-center ">Policies</h1>
                            <ul className="text-center">
                                <li className="text-sm mt-[3px]">
                                    <Link href="/privacy-policy">
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li className="text-sm mt-[3px]">
                                    <Link href="/terms-and-conditions">
                                        Terms & Conditions
                                    </Link>
                                </li>
                                <li className="text-sm mt-[3px]">
                                    <Link href="/refund-policy">
                                        Refund Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="w-full flex flex-col items-center mt-[8px]">
                            <h1 className="text-[18px] font-bold ">Follow Us</h1>
                            <ul className="flex items-center my-3 gap-2">
                                <Link href="https://www.instagram.com/the_compassion_collaborative/" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Instagram size={16} />
                                    </li>
                                </Link>
                                <Link href="https://www.facebook.com/profile.php?id=61573594563267" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Facebook size={16} />
                                    </li>
                                </Link>

                                <Link href="https://youtube.com/@tccbd.mental.health?si=HV2ZYp75HYCdiy95" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Youtube size={16} />
                                    </li>
                                </Link>
                                <Link href="https://www.linkedin.com/company/tccbd/" target="_blank">
                                    <li className="border-2  border-black rounded-full inline-block px-2 py-2">
                                        <Linkedin size={16} />
                                    </li>
                                </Link>
                            </ul>
                            <p className="headingColor text-base">
                                Developed by <Link href="https://brandandvisual.com/">

                                    Brand & Visual</Link>
                            </p>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;
