"use client";

import { Therapist } from '@/types';
import Image from 'next/image';
import { useState } from 'react';
import ImagePopup from '@/components/ui/core/image-popup';
import Link from 'next/link';

const TherapistsGrid = ({ filteredTherapists }: { filteredTherapists: Therapist[] }) => {
    const [popupImage, setPopupImage] = useState<{
        src: string;
        alt: string;
    } | null>(null);

    const handleViewMoreClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        // Only show popup if serviceImage exists
        if (therapist.serviceImage) {
            setPopupImage({
                src: therapist.serviceImage,
                alt: `${therapist.name} - Service Details`
            });
        }
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8 mb-20">
                {filteredTherapists.map((therapist) => (
                    <div
                        key={therapist.id}
                        className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 w-full max-w-[362px] mx-auto h-auto min-h-[495px] group px-2 py-2 sm:px-4 sm:py-[17px]"
                    >
                        <div className="relative bg-gradient-to-br rounded-[8px] w-full h-0 pb-[80%] overflow-hidden">
                            <Image
                                src={therapist.image}
                                alt={therapist.name}
                                fill
                                priority
                                className="object-top w-full h-full transition-transform duration-300 group-hover:scale-105"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                        </div>

                        {/* Enhanced Info Section */}
                        <div className="mt-[20px]">
                            <div className="flex items-center justify-center">
                                <div className="w-full">
                                    <h3 className="font-bold text-xl text-secondary text-center">
                                        {therapist.name}
                                    </h3>
                                    {/* <h3 className="font-bold text-xl text-secondary text-center mb-1">
                                        {therapist.title}
                                    </h3> */}
                                    <p className="text-gray-600 text-sm mb-5 text-center">
                                        {therapist.specialty}
                                    </p>
                                </div>
                            </div>

                            {/* Price and Duration */}
                            <div className="grid grid-cols-2 gap-4 mb-5">
                                <div className="bg-[#D7F4FF] rounded-[24px] p-1 text-center">
                                    <p className="text-[12px] text-[#231F20]">
                                        {therapist.price}
                                    </p>
                                </div>
                                <div className="bg-[#D7F4FF] rounded-[24px] p-1 text-center">
                                    <p className="text-[12px] text-[#231F20]">
                                        {therapist.rating}
                                    </p>
                                </div>
                            </div>



                            <div className="flex flex-col items-end gap-4">
                                <Link
                                    href={{
                                        pathname: "/confirm-book",

                                    }}
                                    className="w-full"
                                >
                                    <button
                                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-[15px] font-bold text-black py-[6px] px-6 rounded-[8px] transition-all duration-200 hover:shadow-md hover:scale-105 active:scale-95"
                                    >
                                        Book a Session
                                    </button>
                                </Link>
                                {therapist.serviceImage && (
                                    <button
                                        className="text-gray-800 font-semibold underline transition-all text-[14px] duration-200 hover:text-gray-600"
                                        onClick={(e) => handleViewMoreClick(therapist, e)}
                                    >
                                        View More
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Image Popup */}
            {popupImage && (
                <ImagePopup
                    src={popupImage.src}
                    alt={popupImage.alt}
                    isOpen={!!popupImage}
                    onClose={closePopup}
                />
            )}
        </>
    );
};

export default TherapistsGrid;