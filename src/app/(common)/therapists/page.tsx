'use client';

import React, { useState } from 'react'

const page = () => {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const therapists = [
    {
      id: 1,
      name: 'Sabina Jahan',
      title: 'PhD Fellow',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychotherapy'
    },
    {
      id: 2,
      name: 'Tabassum Inshira',
      title: 'Tabassum Inshira',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychotherapy'
    },
    {
      id: 3,
      name: 'Yasmin Rahman',
      title: 'Nira',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Psychiatric Support'
    },
    {
      id: 4,
      name: 'Md Zaveed Bin',
      title: 'Alam',
      specialty: 'And Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Single Session Therapy (SST)'
    },
    {
      id: 5,
      name: 'Zahara',
      title: 'Perveen',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Support Groups'
    },
    {
      id: 6,
      name: 'Rubina',
      title: 'Jahan',
      specialty: 'Clinical Psychologist',
      image: '/api/placeholder/150/200',
      price: '3000-4000 BDT',
      rating: '90-95 minutes',
      category: 'Specialized Care Units'
    }
  ]

  const filterOptions = [
    'All',
    'Psychotherapy',
    'Psychiatric Support',
    'Single Session Therapy (SST)',
    'Support Groups',
    'Coaching & Training & Capacity Building',
    'Specialized Care Units'
  ]

  const filteredTherapists = selectedFilter === 'All' 
    ? therapists 
    : therapists.filter(therapist => therapist.category === selectedFilter)

  return (
    <div className="min-h-screen">
      <div>
        {/* Header */}
        <div className="support-groups w-full bg-[#E5EEFF] px-[8vw] py-[10vh] flex flex-col items-center gap-8 h-[70vh]">
        <h2 className="text-3xl font-semibold mt-10">Book a Session</h2>
        <p>
          Book a virtual session with any therapist from anywhere, or visit us
          in person.
        </p>
      </div>

        {/* Filter Dropdown */}
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-medium">Sort by:</span>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="bg-white border border-gray-300 rounded-md px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[200px] text-left flex items-center justify-between"
              >
                {selectedFilter}
                <svg
                  className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedFilter(option)
                        setIsDropdownOpen(false)
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                        selectedFilter === option ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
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

        {/* Therapist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
          {filteredTherapists.map((therapist) => (
            <div key={therapist.id} className="bg-white rounded-lg w-[24vw] shadow-md overflow-hidden">
              {/* Therapist Image */}
              <div className="h-[30vh] w-[24vw] bg-gray-200 flex items-center justify-center">
                <div className="w-32 h-40 bg-gray-300 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Photo</span>
                </div>
              </div>
              
              {/* Therapist Info */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{therapist.name}</h3>
                <p className="font-semibold text-gray-800 mb-1">{therapist.title}</p>
                <p className="text-gray-600 text-sm mb-3">{therapist.specialty}</p>
                
                <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                  <span>{therapist.price}</span>
                  <span>{therapist.rating}</span>
                </div>
                
                {/* Action Buttons */}
                <div className="space-y-2">
                  <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded-md transition-colors">
                    Book a Session
                  </button>
                  <button className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-md border border-gray-300 transition-colors">
                    View More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTherapists.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No therapists found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default page