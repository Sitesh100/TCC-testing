'use client'
import ImagePopup from '@/components/ui/core/image-popup';
import { useServiceProvider } from '@/context/ServiceProviderContext';
import { Therapist } from '@/types';
import Link from 'next/link';
import React, { useState } from 'react';

const TherapistAction = ({ therapist }: { therapist: Therapist }) => {
    const { setService, setProviderName } = useServiceProvider();


    const [showPopUpImage, setPopupImage] = useState<boolean>(false);

    const handleViewMoreClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        if (therapist.serviceImage) {
            setPopupImage(true);
        }
    };

    const closePopup = () => {
        setPopupImage(false);
    };

    const handleBookASession = () => {
        // logic to book a session
        setProviderName(therapist?.name);
        setService(therapist?.serviceCategories);

    }

    return (

        <>

            <div className="flex flex-col items-end gap-4">
                <Link
                    href={{
                        pathname: "/confirm-book",
                        query: {
                            therapistId: therapist.id,
                        }

                    }}
                    className="w-full"
                >
                    <button
                        onClick={handleBookASession}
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
            {/* Image Popup */}
            {showPopUpImage && (
                <ImagePopup
                    src={therapist?.serviceImage ?? ''}
                    alt={therapist?.name}
                    isOpen={!!showPopUpImage}
                    onClose={closePopup}
                />
            )}
        </>


    );
};

export default TherapistAction;