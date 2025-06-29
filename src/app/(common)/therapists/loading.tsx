// app/(common)/therapists/loading.tsx
import React from 'react';

const Loading = () => {
    return (
        <div className="min-h-screen">
            {/* Header section */}
            <div className="relative pt-24 md:pt-[200px] bg-[#E5EEFF] md:pb-[84px] overflow-hidden">
                <div className="relative z-10 max-w-full w-[1260px] md:pb-0 pb-[40px] md:px-0 px-4 mx-auto text-center">
                    <div className="h-8 md:h-16 bg-gray-200 rounded mb-4 animate-pulse"></div>
                    <div className="h-4 md:h-6 bg-gray-200 rounded w-2/3 mx-auto animate-pulse"></div>
                </div>
            </div>

            {/* Content section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Filter section */}
                <div className="md:mb-12 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="h-6 bg-gray-200 rounded w-20 animate-pulse"></div>
                        <div className="h-6 bg-gray-200 rounded w-6 animate-pulse"></div>
                        <div className="h-10 bg-gray-200 rounded w-64 animate-pulse"></div>
                    </div>
                </div>

                {/* Therapists grid skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8 mb-20">
                    {[...Array(6)].map((_, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-sm border border-gray-100 w-full max-w-[362px] mx-auto h-[495px] px-2 py-2 sm:px-4 sm:py-[17px] animate-pulse"
                        >
                            <div className="bg-gray-200 rounded-[8px] w-full h-0 pb-[65%] mb-[20px]"></div>
                            <div className="space-y-3">
                                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                                <div className="h-3 bg-gray-200 rounded w-2/3 mx-auto"></div>
                                <div className="grid grid-cols-2 gap-4 mt-5">
                                    <div className="h-8 bg-gray-200 rounded-[24px]"></div>
                                    <div className="h-8 bg-gray-200 rounded-[24px]"></div>
                                </div>
                                <div className="h-10 bg-gray-200 rounded-[8px] mt-5"></div>
                                <div className="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Loading;