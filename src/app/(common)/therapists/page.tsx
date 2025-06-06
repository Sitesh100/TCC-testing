"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
// import TherapistPopup from '@/components/shareds/TherapistPopup';

// Define the Therapist interface
interface Therapist {
  id: number;
  name: string;
  title: string;
  // subTitle: string;
  specialty: string;
  image: string;
  price: string;
  rating: string;
  category: string;
  experience: string;
  location: string;
  reviews: number;
  totalReviews: number;
}

const Therapist = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  // const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  // const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);

  const therapists: Therapist[] = [
    {
      id: 1,
      name: "Sabina Jahan",

      title: "PhD Fellow",
      // subTitle:PhD Fellow,
      specialty: "Clinical Psychologist",
      image: "/therapists/Sabiha.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Psychotherapy",
      experience: "5+ years",
      location: "Dhaka",
      reviews: 4.8,
      totalReviews: 127,
    },
    {
      id: 2,
      name: "Sowmic",
      title: "Tabassum Inshira",
      specialty: "And Clinical Psychologist",
      image: "/therapists/sowmic.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Psychotherapy",
      experience: "7+ years",
      location: "Dhaka",
      reviews: 4.9,
      totalReviews: 89,
    },
    {
      id: 3,
      name: "Tasmin Rahman ",
      title: "Nira",

      specialty: "And Clinical Psychologist",
      image: "/therapists/Tasnim.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Psychiatric Support",
      experience: "8+ years",
      location: "Chittagong",
      reviews: 4.7,
      totalReviews: 203,
    },
    {
      id: 4,
      name: "Md Zaveed Bin",
      title: "Alam",
      specialty: "And Clinical Psychologist",
      image: "/therapists/Zayeed.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Single Session Therapy (SST)",
      experience: "6+ years",
      location: "Dhaka",
      reviews: 4.6,
      totalReviews: 156,
    },
    {
      id: 5,
      name: "Zahara",
      title: "Perveen",
      specialty: "Clinical Psychologist",
      image: "/therapists/Praveen.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Support Groups",
      experience: "4+ years",
      location: "Sylhet",
      reviews: 4.8,
      totalReviews: 94,
    },
    {
      id: 6,
      name: "Rubina",
      title: "Jahan",
      specialty: "Clinical Psychologist",
      image: "/therapists/Rubina.svg",
      price: "3000-4000 BDT",
      rating: "90-95 minutes",
      category: "Specialized Care Units",
      experience: "9+ years",
      location: "Dhaka",
      reviews: 4.9,
      totalReviews: 312,
    },
  ];

  const filterOptions: string[] = [
    "All",
    "Psychotherapy",
    "Psychiatric Support",
    "Single Session Therapy (SST)",
    "Support Groups",
    "Coaching & Training & Capacity Building",
    "Specialized Care Units",
  ];

  const filteredTherapists =
    selectedFilter === "All"
      ? therapists
      : therapists.filter((therapist) => therapist.category === selectedFilter);

  // const handleCardClick = (therapist: Therapist) => {
  //   setSelectedTherapist(therapist);
  //   setIsPopupOpen(true);
  // };

  // const handleViewMoreClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
  //   e.stopPropagation();
  //   setSelectedTherapist(therapist);
  //   setIsPopupOpen(true);
  // };

  // const closePopup = () => {
  //   setIsPopupOpen(false);
  //   setSelectedTherapist(null);
  // };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header with Gradient */}
      <div className="relative md:h-[400px] h-[240px] bg-[#E5EEFF] w-screen max-w-[100%] px-4 sm:px-8 lg:px-[8vw] py-[110px] lg:py-[200px] flex flex-col items-center justify-center overflow-hidden">
  <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 text-center">
    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 md:mb-4 mb-1 leading-tight">
      Choose a Therapist
    </h1>
    <p className="text-[16px] sm:text-xl lg:text-2xl text-gray-900 mx-auto leading-tight max-w-2xl">
      Book a virtual session with any therapist from anywhere, or visit us
      in person.
    </p>
  </div>
</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Enhanced Filter Section */}
        <div className="md:mb-12 mb-8">
          <div className="flex flex-col items-start md:items-center sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center justify-center">
              <span className="text-gray-950 font-medium text-[20px] md:text-[24px]">
                Sort
              </span>
              <Image
                src="/therapists/filter.svg"
                alt="Filter Icon"
                width={26}
                height={26}
              />
              <span className="text-gray-950 font-medium text-[20px] md:text-[24px] mr-[13px]">
                :
              </span>

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="bg-white border-2 border-[#818181] rounded-[8px] md:px-2 px-4 py-2 md:py-[6px] text-gray-700 hover:border-[#231F20] hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-[#231F20] focus:border-transparent min-w-[207px] text-left h-[34px] flex items-center justify-between shadow-sm transition-all"
                >
                  <span className="font-medium text-[20px]">
                    {selectedFilter}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                    {filterOptions.map((option, index) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSelectedFilter(option);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-6 py-3  hover:bg-blue-50 transition-colors ${
                          selectedFilter === option
                            ? "bg-blue-100 text-blue-700 font-medium border-r-4 border-blue-500"
                            : "text-gray-700"
                        } ${
                          index !== filterOptions.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Therapist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8 mb-20">
  {filteredTherapists.map((therapist) => (
    <div
      key={therapist.id}
      className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 w-full max-w-[362px] mx-auto h-auto min-h-[495px] group px-2 py-2 sm:px-4 sm:py-[17px]"
    >
      {/* Responsive Image Container */}
      <div className="relative bg-gradient-to-br rounded-[8px] w-full h-0 pb-[65%] overflow-hidden">
        <Image
          src={therapist.image}
          alt={therapist.name}
          fill
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

              {/* Enhanced Info Section */}
              <div className=" mt-[20px] ">
                <div className="flex items-center justify-center">
                  <div className=" w-[196px]">
                    <h3 className="font-bold text-xl text-gray-900 text-center ">
                      {therapist.name}
                    </h3>
                    <h3 className="font-bold text-xl text-gray-900 text-center mb-1 ">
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
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                      e.stopPropagation()
                    }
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
      </div>

      {/* Therapist Popup */}
      {/* <TherapistPopup
        isOpen={isPopupOpen}
        onClose={closePopup}
        therapist={selectedTherapist}
      /> */}
    </div>
  );
};

export default Therapist;
