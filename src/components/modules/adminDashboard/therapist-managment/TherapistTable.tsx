"use client";

import { useState, useEffect } from "react";
import { Eye, Edit, X, Loader2 } from "lucide-react";
import Image from "next/image";
import SearchBar from "./SearchBar";
import TherapistFormModal from "./TherapistFormModal";
// import FilterPanel from "./FilterPanel";

interface Therapist {
  id: number;
  name: string;
  specialty: {
    name: string;
    slug: string | null;
  };
  serviceCategories?: string[];
  serviceCategory?: string[];
  avatar: string;
  serviceImage?: string | null;
  price: {
    min: number;
    max: number | null;
  };
  time: string;
  experience: string;
}

interface PopupImage {
  src: string;
  alt: string;
}

interface FormData {
  name: string;
  specialty: string;
  serviceCategories: string;
  avatar: string;
  serviceImage: string;
  priceMin: number;
  priceMax: number | null;
  time: string;
  experience: string;
}

interface FilterOptions {
  experience: string;
  serviceCategories: string[];
  specialty: string;
  priceRange: {
    min: number;
    max: number;
  };
}

function TherapistsTable() {
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [filteredTherapists, setFilteredTherapists] = useState<Therapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    experience: "",
    serviceCategories: [],
    specialty: "",
    priceRange: { min: 0, max: 10000 }
  });
  const [popupImage, setPopupImage] = useState<PopupImage | null>(null);
  const [editingTherapist, setEditingTherapist] = useState<Therapist | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  useEffect(() => {
    fetchTherapists();
  }, []);

  useEffect(() => {
    filterTherapists();
  }, [therapists, searchQuery, filters]);

  const fetchTherapists = async () => {
    try {
      const response = await fetch('/api/therapists');
      const result = await response.json();
      if (result.success) {
        setTherapists(result.data);
      }
    } catch (error) {
      console.error('Error fetching therapists:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTherapists = () => {
    let filtered = [...therapists];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(therapist =>
        therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        therapist.specialty.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Experience filter
    if (filters.experience) {
      filtered = filtered.filter(therapist =>
        therapist.experience.toLowerCase().includes(filters.experience.toLowerCase())
      );
    }

    // Service categories filter
    if (filters.serviceCategories.length > 0) {
      filtered = filtered.filter(therapist => {
        const categories = therapist.serviceCategories || therapist.serviceCategory || [];
        return filters.serviceCategories.some(filterCategory =>
          categories.includes(filterCategory)
        );
      });
    }

    // Specialty filter
    if (filters.specialty) {
      filtered = filtered.filter(therapist =>
        therapist.specialty.name.toLowerCase().includes(filters.specialty.toLowerCase())
      );
    }

    // Price range filter
    filtered = filtered.filter(therapist =>
      therapist.price.min >= filters.priceRange.min &&
      therapist.price.min <= filters.priceRange.max
    );

    setFilteredTherapists(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  

  const handleAddTherapist = () => {
    setEditingTherapist(null);
    setIsAddDialogOpen(true);
  };

  const handleViewMoreClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    
    if (therapist.serviceImage) {
      setPopupImage({
        src: therapist.serviceImage,
        alt: `${therapist.name} - Service Details`
      });
    }
  };

  const closePopup = () => {
    setPopupImage(null);
  };

  const handleEditClick = (therapist: Therapist, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setEditingTherapist(therapist);
    setIsEditDialogOpen(true);
  };

  const handleFormSubmit = async (formData: FormData, therapist?: Therapist) => {
    try {
      if (therapist) {
        // Edit mode
        const updatedTherapist = {
          ...therapist,
          name: formData.name,
          specialty: {
            ...therapist.specialty,
            name: formData.specialty
          },
          serviceCategories: formData.serviceCategories.split(',').map(cat => cat.trim()).filter(cat => cat.length > 0),
          avatar: formData.avatar,
          serviceImage: formData.serviceImage || null,
          price: {
            min: formData.priceMin,
            max: formData.priceMax
          },
          time: formData.time,
          experience: formData.experience
        };

        // API call for edit
        const response = await fetch(`/api/therapists/${therapist.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedTherapist)
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            setTherapists(prev => 
              prev.map(t => 
                t.id === therapist.id ? updatedTherapist : t
              )
            );
            console.log('Therapist updated successfully');
          }
        } else {
          console.error('Failed to update therapist');
        }
      } else {
        // Add mode
        const newTherapist = {
          name: formData.name,
          specialty: {
            name: formData.specialty,
            slug: formData.specialty.toLowerCase().replace(/\s+/g, '-')
          },
          serviceCategories: formData.serviceCategories.split(',').map(cat => cat.trim()).filter(cat => cat.length > 0),
          avatar: formData.avatar,
          serviceImage: formData.serviceImage || null,
          price: {
            min: formData.priceMin,
            max: formData.priceMax
          },
          time: formData.time,
          experience: formData.experience
        };

        // API call for add (simulated since no API exists)
        // const response = await fetch('/api/therapists', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(newTherapist)
        // });

        // Since there's no API, we'll simulate adding to the local state
        const simulatedResponse = {
          ...newTherapist,
          id: Math.max(...therapists.map(t => t.id), 0) + 1
        };

        setTherapists(prev => [...prev, simulatedResponse]);
        console.log('New therapist added successfully');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      throw error; // Re-throw to let the form component handle it
    }
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingTherapist(null);
  };

  const handleCloseAddDialog = () => {
    setIsAddDialogOpen(false);
  };

  const formatPrice = (price: { min: number; max: number | null }) => {
    if (price.max) {
      return `৳${price.min.toLocaleString()} - ৳${price.max.toLocaleString()}`;
    }
    return `৳${price.min.toLocaleString()}+`;
  };

  const getServiceCategoriesBadges = (therapist: Therapist) => {
    const categories = therapist.serviceCategories || therapist.serviceCategory || [];
    
    return categories.map((category, index) => (
      <span 
        key={index} 
        className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-1 mb-1 border border-blue-200"
      >
        {category.replace(/-/g, ' ').replace(/&/g, '&').replace(/\b\w/g, l => l.toUpperCase())}
      </span>
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-[#00ADEE]" />
        <span className="ml-3 text-gray-600">Loading therapists...</span>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 ml-12 space-y-6 w-[79vw]">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Therapists Management</h1>
            <p className="text-gray-600 mt-1">Manage therapist profiles and information</p>
          </div>
          <div className="text-sm text-gray-500">
            Total: {filteredTherapists.length} therapist{filteredTherapists.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* <div className="lg:col-span-1">
          <FilterPanel 
            therapists={therapists}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
            currentFilters={filters}
          />
        </div> */}
        
        <div className="lg:col-span-3 space-y-4 w-[76vw]">
          <SearchBar 
            onSearch={handleSearch} 
            searchQuery={searchQuery} 
            onAddTherapist={handleAddTherapist}
          />
          
          {/* Table Container */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Avatar
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Specialty
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service Categories
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price Range
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Experience
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredTherapists.map((therapist) => (
                    <tr key={therapist.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <Image 
                          src={therapist.avatar} 
                          alt={therapist.name}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 shadow-sm"
                        />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900 text-sm">{therapist.name}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-xs text-gray-600">{therapist.specialty.name}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap max-w-xs">
                          {getServiceCategoriesBadges(therapist)}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-xs font-medium text-gray-900">
                          {formatPrice(therapist.price)}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-xs text-gray-600">{therapist.experience}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => handleViewMoreClick(therapist, e)}
                            disabled={!therapist.serviceImage}
                            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium transition-all duration-200 ${
                              therapist.serviceImage 
                                ? 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-300' 
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-300'
                            }`}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </button>
                          <button
                            onClick={(e) => handleEditClick(therapist, e)}
                            className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-[#00ADEE] hover:bg-blue-200 border border-blue-300 transition-all duration-200"
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredTherapists.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg">No therapists found</div>
                <div className="text-gray-400 text-sm mt-2">
                  {searchQuery || filters.experience || filters.serviceCategories.length > 0 || filters.specialty
                    ? 'Try adjusting your search or filters'
                    : 'Add some therapists to get started'
                  }
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Popup Modal */}
      {popupImage && (
        <div className="fixed inset-0 backdrop-blur-xs bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-lg overflow-hidden shadow-2xl">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10 transition-colors duration-200"
            >
              <X className="h-6 w-6 text-gray-600" />
            </button>
            <div className="p-4">
              <Image
                src={popupImage.src}
                alt={popupImage.alt}
                width={800}
                height={600}
                className="w-full h-full object-contain max-h-[80vh]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Form Modals */}
      <TherapistFormModal
        isOpen={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        onSubmit={handleFormSubmit}
        therapist={editingTherapist}
        isEdit={true}
      />

      <TherapistFormModal
        isOpen={isAddDialogOpen}
        onClose={handleCloseAddDialog}
        onSubmit={handleFormSubmit}
        therapist={null}
        isEdit={false}
      />
    </div>
  );
}

export default TherapistsTable;