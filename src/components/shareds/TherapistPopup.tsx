"use client";

import React from "react";
import logoImage from "@/assets/logo/tcclogo.svg";
import Image from "next/image";

// Define the Therapist type
interface Therapist {
  name: string;
  title: string;
  specialty: string;
}

// Define the props type for the component
interface TherapistPopupProps {
  isOpen: boolean;
  onClose: () => void;
  therapist: Therapist | null;
}

const TherapistPopup: React.FC<TherapistPopupProps> = ({ isOpen, onClose, therapist }) => {
  if (!isOpen || !therapist) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-xl bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-md w-full mx-4 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center text-red-600 transition-colors"
          aria-label="Close popup"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-t-lg">
          <div className="flex items-center gap-4">
            {/* Profile Image */}
            <div className="w-20 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-b from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="text-gray-600 text-xs">Photo</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="mb-2">
                <h2 className="text-xl font-bold text-gray-900">
                  {therapist.name}
                </h2>
                <p className="text-sm text-gray-700 font-medium">
                  {therapist.title}
                </p>
                <p className="text-sm text-gray-600">{therapist.specialty}</p>
              </div>

              {/* Experience Badge */}
              <div className="bg-cyan-400 text-white px-3 py-1 rounded-full text-sm font-semibold inline-flex items-center">
                <span className="text-lg font-bold mr-1">16+</span>
                <span className="text-xs">
                  years of
                  <br />
                  experience
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Areas of Expertise */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3 bg-yellow-300 px-2 py-1 rounded inline-block">
              Areas of Expertise:
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Child and Adult Mental Health Care
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Family and Couple Therapy
              </li>
            </ul>
          </div>

          {/* Major Services */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3 bg-yellow-300 px-2 py-1 rounded inline-block">
              Major Training:
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Cognitive Behavior Therapy (CBT)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Dialectical Behavior Therapy (DBT)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Narrative Therapy
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Mindfulness
              </li>
            </ul>
          </div>

          {/* Footer Logo */}
          <div className="flex items-center justify-between">
            <Image src={logoImage} alt="TCC Logo" width={100} />
            {/* Book Session Button */}
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-md transition-colors">
              Book a Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistPopup;