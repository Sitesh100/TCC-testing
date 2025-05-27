'use client';

import React, { useState } from 'react';
import { Star, Clock, DollarSign, Filter, ChevronDown, User, MapPin } from 'lucide-react';
import TherapistPopup from '@/components/shareds/TherapistPopup';

// Define the Therapist interface
interface Therapist {
  id: number;
  name: string;
  title: string;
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
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);

  const therapists: Therapist[] = [
    {
      id: 1,
      name: 'Sabina Jahan',
      title: 'PhD Fellow',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychotherapy',
      experience: '5+ years',
      location: 'Dhaka',
      reviews: 4.8,
      totalReviews: 127,
    },
    {
      id: 2,
      name: 'Tabassum Inshira',
      title: 'Tabassum Inshira',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychotherapy',
      experience: '7+ years',
      location: 'Dhaka',
      reviews: 4.9,
      totalReviews: 89,
    },
    {
      id: 3,
      name: 'Yasmin Rahman',
      title: 'Nira',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychiatric Support',
      experience: '8+ years',
      location: 'Chittagong',
      reviews: 4.7,
      totalReviews: 203,
    },
    {
      id: 4,
      name: 'Md Zaveed Bin',
      title: 'Alam',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Single Session Therapy (SST)',
      experience: '6+ years',
      location: 'Dhaka',
      reviews: 4.6,
      totalReviews: 156,
    },
    {
      id: 5,
      name: 'Zahara',
      title: 'Perveen',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Support Groups',
      experience: '4+ years',
      location: 'Sylhet',
      reviews: 4.8,
      totalReviews: 94,
    },
    {
      id: 6,
      name: 'Rubina',
      title: 'Jahan',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Specialized Care Units',
      experience: '9+ years',
      location: 'Dhaka',
      reviews: 4.9,
      totalReviews: 312,
    },
  ];

  const filterOptions: string[] = [
    'All',
    'Psychotherapy',
    'Psychiatric Support',
    'Single Session Therapy (SST)',
    'Support Groups',
    'Coaching & Training & Capacity Building',
    'Specialized Care Units',
  ];

  const filteredTherapists = selectedFilter === 'All'
    ? therapists
    : therapists.filter((therapist) => therapist.category === selectedFilter);

  const handleCardClick = (therapist: Therapist) => {
    setSelectedTherapist(therapist);
    setIsPopupOpen(true);
  };

  const handleViewMoreClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSelectedTherapist(therapist);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedTherapist(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header with Gradient */}
      <div className="relative w-full bg-gradient-to-br from-[#E5EEFF] via-[#E5EEFF] to-[#D0E2FF] px-4 sm:px-8 lg:px-[8vw] py-16 lg:py-24 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-500 rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto mt-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Choose Your
            <span className="block bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">Perfect Therapist</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Connect with qualified mental health professionals from the comfort of your home, or schedule an in-person consultation at our clinics.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="w-4 h-4" />
              <span>Flexible Scheduling</span>
            </div>
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2">
              <User className="w-4 h-4" />
              <span>Licensed Professionals</span>
            </div>
            <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2">
              <MapPin className="w-4 h-4" />
              <span>Virtual & In-Person</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Enhanced Filter Section */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Therapists</h2>
              <p className="text-gray-600">
                Showing {filteredTherapists.length} of {therapists.length} available therapists
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700 font-medium">Filter by specialty:</span>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="bg-white border-2 border-gray-200 rounded-xl px-6 py-3 text-gray-700 hover:border-blue-300 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[220px] text-left flex items-center justify-between shadow-sm transition-all"
                >
                  <span className="font-medium">{selectedFilter}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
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
                        className={`w-full text-left px-6 py-3 hover:bg-blue-50 transition-colors ${
                          selectedFilter === option
                            ? 'bg-blue-100 text-blue-700 font-medium border-r-4 border-blue-500'
                            : 'text-gray-700'
                        } ${index !== filterOptions.length - 1 ? 'border-b border-gray-100' : ''}`}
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {filteredTherapists.map((therapist) => (
            <div
              key={therapist.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 group"
              onClick={() => handleCardClick(therapist)}
            >
              {/* Enhanced Image Section */}
              <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                <div className="w-36 h-44 bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <User className="w-16 h-16 text-gray-500" />
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                  <span className="text-xs font-medium text-gray-600">{therapist.experience}</span>
                </div>
              </div>

              {/* Enhanced Info Section */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-bold text-xl text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {therapist.name}
                  </h3>
                  <p className="font-semibold text-gray-700 mb-1">{therapist.title}</p>
                  <p className="text-gray-600 text-sm">{therapist.specialty}</p>
                </div>

                {/* Rating and Location */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">{therapist.reviews}</span>
                    <span className="text-gray-500 text-sm">({therapist.totalReviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{therapist.location}</span>
                  </div>
                </div>

                {/* Price and Duration */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <DollarSign className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                    <p className="text-sm font-semibold text-gray-900">{therapist.price}</p>
                    <p className="text-xs text-gray-500">Per Session</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <Clock className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                    <p className="text-sm font-semibold text-gray-900">{therapist.rating}</p>
                    <p className="text-xs text-gray-500">Duration</p>
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="space-y-3">
                  <button
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-200 hover:shadow-md hover:scale-105 active:scale-95"
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => e.stopPropagation()}
                  >
                    Book a Session
                  </button>
                  <button
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-6 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-sm"
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleViewMoreClick(therapist, e)}
                  >
                    View More Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced No Results */}
        {filteredTherapists.length === 0 && (
          <div className="text-center py-20">
            <div className="mb-6">
              <User className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No therapists found</h3>
            <p className="text-gray-500 text-lg mb-6">
              We couldn&apos;t find any therapists matching your current filter selection.
            </p>
            <button
              onClick={() => setSelectedFilter('All')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Show All Therapists
            </button>
          </div>
        )}
      </div>

      {/* Therapist Popup */}
      <TherapistPopup
        isOpen={isPopupOpen}
        onClose={closePopup}
        therapist={selectedTherapist}
      />
    </div>
  );
};

export default Therapist;