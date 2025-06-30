"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface ImagePopupProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImagePopup = ({ src, alt, isOpen, onClose }: ImagePopupProps) => {
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscKey);
      
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
  <div className="fixed inset-0 bg-transparent backdrop-blur-md bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div className="relative max-h-[90vh] w-fit">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute -top-4 -right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
        aria-label="Close popup"
      >
        <X className="w-6 h-6 text-gray-600" />
      </button>

      {/* Image container */}
      <div className="relative md:w-[500px] sm:w-[400px] xs:w-[350px] w-[300px] bg-white rounded-lg overflow-hidden shadow-2xl">
        <Image
          src={src}
          alt={alt}
          width={500}
          height={600}
          className="w-full h-full object-contain"
          priority
        />
      </div>
    </div>

    {/* Background click to close */}
    <div
      className="absolute inset-0 -z-10"
      onClick={onClose}
      aria-label="Close popup"
    />
  </div>
);

};

export default ImagePopup;