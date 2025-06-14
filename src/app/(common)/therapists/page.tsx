"use client";

import React, { useState } from "react";
import { ArrowUpAZ } from "lucide-react";
import Image from "next/image";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Therapist } from "@/types";

const TherapistPage = () => {


  const [selectedCategory, setSelectedCategory] = useState<string>("All");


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



  const filteredTherapists = selectedCategory === "All"
    ? therapists
    : therapists.filter(
      (therapist) => therapist.category === selectedCategory
    );


  const handleCategoryChange = (value: string) => {
    console.log("Selected category:", value);
    setSelectedCategory(value);
  };


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header with Gradient */}
      <div className="relative pt-24 md:pt-[200px] bg-[#E5EEFF] md:pb-[84px]  overflow-hidden">
        <div className="relative z-10 max-w-full w-[1260px] md:pb-0 pb-[40px] md:px-0 px-4 mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-secondary md:mb-4 mb-1 leading-tight">
            Choose a Therapist
          </h1>
          <p className="text-[16px] sm:text-xl lg:text-2xl text-secondary mx-auto leading-tight max-w-2xl">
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
              <span className="text-accent font-semibold text-base md:text-[24px]">
                Sort
              </span>
              <ArrowUpAZ />
              <span className="text-accent font-medium text-[20px] md:text-[24px] mr-[13px]">
                :
              </span>

              <div className="relative">
                <Select onValueChange={handleCategoryChange}>
                  <SelectTrigger className="md:w-[280px] sm:w-[218px] w-[209px]">
                    <SelectValue placeholder="Select Therapist" />
                  </SelectTrigger>
                  <SelectContent>
                    {filterOptions.map((option, index) => (
                      <SelectItem key={index} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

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

export default TherapistPage;
