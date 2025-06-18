import { Therapist } from '@/types';
import Image from 'next/image';

const TherapistsGrid = ({ filteredTherapists }: { filteredTherapists: Therapist[] }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8 mb-20">
            {filteredTherapists.map((therapist) => (
                <div
                    key={therapist.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 w-full max-w-[362px] mx-auto h-auto min-h-[495px] group px-2 py-2 sm:px-4 sm:py-[17px]"
                >
                    <div className="relative bg-gradient-to-br rounded-[8px] w-full h-0 pb-[65%] overflow-hidden">
                        <Image
                            src={therapist.image}
                            alt={therapist.name}
                            fill

                            priority
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    </div>

                    {/* Enhanced Info Section */}
                    <div className=" mt-[20px] ">
                        <div className="flex items-center justify-center">
                            <div className=" w-[196px]">
                                <h3 className="font-bold text-xl text-secondary text-center ">
                                    {therapist.name}
                                </h3>
                                <h3 className="font-bold text-xl text-secondary text-center mb-1 ">
                                    {therapist.title}
                                </h3>
                                {/* <p className="font-semibold text-gray-700 mb-1">{therapist.title}</p> */}
                                <p className="text-gray-600 text-sm mb-5 text-center">
                                    {therapist.specialty}
                                </p>
                            </div>
                        </div>

                        {/* Price and Duration */}
                        <div className="grid grid-cols-2 gap-4 mb-5">
                            <div className="bg-[#D7F4FF] rounded-[24px] p-1 text-center">
                                {/* <DollarSign className="w-4 h-4 text-gray-600 mx-auto mb-1" /> */}
                                <p className="text-[12px] text-[#231F20]">
                                    {therapist.price}
                                </p>
                                {/* <p className="text-xs text-gray-500">Per Session</p> */}
                            </div>
                            <div className="bg-[#D7F4FF] rounded-[24px] p-1 text-center">
                                {/* <Clock className="w-4 h-4 text-gray-600 mx-auto mb-1" /> */}
                                <p className="text-[12px] text-[#231F20]">
                                    {therapist.rating}
                                </p>
                                {/* <p className="text-xs text-gray-500">Duration</p> */}
                            </div>
                        </div>

                        {/* Enhanced Action Buttons */}
                        <div className="flex flex-col items-end gap-4">
                            <button
                                className="w-full bg-yellow-400 hover:bg-yellow-500 text-[15px] font-bold text-black py-[6px] px-6 rounded-[8px] transition-all duration-200 hover:shadow-md hover:scale-105 active:scale-95"

                            >
                                Book a Session
                            </button>
                            <button
                                className=" text-gray-800 font-semibold underline transition-all text-[14px] duration-200"
                            // onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleViewMoreClick(therapist, e)}
                            >
                                View More
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TherapistsGrid;