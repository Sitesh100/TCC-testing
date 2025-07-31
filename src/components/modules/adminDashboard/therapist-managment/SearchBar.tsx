"use client";

import { useState, useEffect } from "react";
import { Search, X, Plus } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  searchQuery: string;
  onAddTherapist: () => void;
}

const SearchBar = ({ onSearch, searchQuery, onAddTherapist }: SearchBarProps) => {
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localQuery);
  };

  const handleClear = () => {
    setLocalQuery("");
    onSearch("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalQuery(value);
    // Real-time search
    onSearch(value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={localQuery}
              onChange={handleInputChange}
              placeholder="Search by therapist name or specialty..."
              className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-colors shadow-sm"
            />
            {localQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            )}
          </div>
          
          <button
            type="button"
            onClick={onAddTherapist}
            className="inline-flex items-center px-6 py-3 bg-[#00ADEE] text-white font-medium rounded-lg shadow-sm hover:bg-[#0094CC] focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:ring-offset-2 transition-all duration-200 whitespace-nowrap"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Therapist
          </button>
        </div>
        
        {localQuery && (
          <div className="mt-2 text-sm text-gray-600">
            Searching for: <span className="font-medium text-gray-900">`{localQuery}`</span>
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;