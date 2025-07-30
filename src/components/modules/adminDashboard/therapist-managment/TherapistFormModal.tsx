"use client";

import { useState, useEffect } from "react";
import { X, Upload, Save, Loader2, Edit, UserPlus } from "lucide-react";
import Image from "next/image";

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

interface TherapistFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData, therapist?: Therapist) => Promise<void>;
  therapist?: Therapist | null;
  isEdit?: boolean;
}

const TherapistFormModal = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  therapist = null, 
  isEdit = false 
}: TherapistFormModalProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    specialty: "",
    serviceCategories: "",
    avatar: "",
    serviceImage: "",
    priceMin: 0,
    priceMax: null,
    time: "",
    experience: ""
  });
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data when modal opens or therapist changes
  useEffect(() => {
    if (isOpen) {
      if (isEdit && therapist) {
        const categories = therapist.serviceCategories || therapist.serviceCategory || [];
        setFormData({
          name: therapist.name,
          specialty: therapist.specialty.name,
          serviceCategories: categories.join(', '),
          avatar: therapist.avatar,
          serviceImage: therapist.serviceImage || "",
          priceMin: therapist.price.min,
          priceMax: therapist.price.max,
          time: therapist.time,
          experience: therapist.experience
        });
      } else {
        // Reset form for add mode
        setFormData({
          name: "",
          specialty: "",
          serviceCategories: "",
          avatar: "",
          serviceImage: "",
          priceMin: 0,
          priceMax: null,
          time: "",
          experience: ""
        });
      }
      setErrors({});
    }
  }, [isOpen, isEdit, therapist]);

  const handleInputChange = (field: keyof FormData, value: string | number | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handleImageUpload = (field: 'avatar' | 'serviceImage', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          [field]: "Image size should be less than 5MB"
        }));
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          [field]: "Please select a valid image file"
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFormData(prev => ({
          ...prev,
          [field]: result
        }));
        
        // Clear error
        if (errors[field]) {
          setErrors(prev => ({
            ...prev,
            [field]: ""
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required field validations
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.specialty.trim()) {
      newErrors.specialty = "Specialty is required";
    }
    if (!formData.serviceCategories.trim()) {
      newErrors.serviceCategories = "At least one service category is required";
    }
    if (!formData.avatar.trim()) {
      newErrors.avatar = "Avatar image is required";
    }
    if (!formData.experience.trim()) {
      newErrors.experience = "Experience is required";
    }
    if (formData.priceMin <= 0) {
      newErrors.priceMin = "Minimum price must be greater than 0";
    }
    if (formData.priceMax !== null && formData.priceMax <= formData.priceMin) {
      newErrors.priceMax = "Maximum price must be greater than minimum price";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit(formData, therapist || undefined);
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    if (!isSaving) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const title = isEdit ? 'Edit Therapist Details' : 'Add New Therapist';
  const subtitle = isEdit ? 'Update therapist information and images' : 'Create a new therapist profile';

  return (
    <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-[#00ADEE] to-[#0094CC] rounded-t-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white flex items-center">
                {isEdit ? <Edit className="h-6 w-6 mr-3" /> : <UserPlus className="h-6 w-6 mr-3" />}
                {title}
              </h3>
              <p className="text-blue-100 text-sm mt-1">{subtitle}</p>
            </div>
            <button
              onClick={handleClose}
              disabled={isSaving}
              className="text-white hover:text-blue-100 transition-colors p-2 hover:bg-white hover:bg-opacity-20 rounded-lg disabled:opacity-50"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 px-4 py-3 space-y-8 overflow-y-auto">
          {/* Basic Information Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-[#00ADEE] rounded-full mr-3"></div>
              Basic Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all ${
                    errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Dr. John Smith"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specialty <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.specialty}
                  onChange={(e) => handleInputChange('specialty', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all ${
                    errors.specialty ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Clinical Psychology"
                />
                {errors.specialty && <p className="text-red-500 text-xs mt-1">{errors.specialty}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  placeholder="5+ Years"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all ${
                    errors.experience ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Session Duration</label>
                <input
                  type="text"
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  placeholder="50-60 minutes"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Service Information Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-green-500 rounded-full mr-3"></div>
              Service Information
            </h4>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Categories <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.serviceCategories}
                onChange={(e) => handleInputChange('serviceCategories', e.target.value)}
                placeholder="individual-psychotherapy, couple-&-family-therapy, psychological-assessment"
                rows={3}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all resize-none ${
                  errors.serviceCategories ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.serviceCategories && <p className="text-red-500 text-xs mt-1">{errors.serviceCategories}</p>}
              <p className="text-xs text-gray-500 mt-2 flex items-center">
                <span className="inline-block w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                Separate multiple categories with commas
              </p>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-yellow-500 rounded-full mr-3"></div>
              Pricing Details
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Price (৳) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.priceMin}
                  onChange={(e) => handleInputChange('priceMin', parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all ${
                    errors.priceMin ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="1000"
                  min="0"
                />
                {errors.priceMin && <p className="text-red-500 text-xs mt-1">{errors.priceMin}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Price (৳)</label>
                <input
                  type="number"
                  value={formData.priceMax || ''}
                  onChange={(e) => handleInputChange('priceMax', e.target.value ? parseInt(e.target.value) : null)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all ${
                    errors.priceMax ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Optional"
                  min="0"
                />
                {errors.priceMax && <p className="text-red-500 text-xs mt-1">{errors.priceMax}</p>}
                <p className="text-xs text-gray-500 mt-2 flex items-center">
                  <span className="inline-block w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                  Leave empty for open-ended pricing
                </p>
              </div>
            </div>
          </div>

          {/* Images Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <div className="w-2 h-6 bg-purple-500 rounded-full mr-3"></div>
              Profile Images
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Avatar Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Avatar Image <span className="text-red-500">*</span>
                </label>
                <div className={`flex flex-col items-center p-6 border-2 border-dashed rounded-lg hover:border-[#00ADEE] transition-colors ${
                  errors.avatar ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}>
                  {formData.avatar ? (
                    <div className="flex flex-col items-center">
                      <Image 
                        src={formData.avatar} 
                        alt="Avatar preview" 
                        width={100}
                        height={100}
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mb-4"
                      />
                      <button
                        type="button"
                        onClick={() => document.getElementById('avatar-upload')?.click()}
                        className="text-sm text-[#00ADEE] hover:text-[#0094CC] font-medium"
                      >
                        Change Avatar
                      </button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <button
                        type="button"
                        onClick={() => document.getElementById('avatar-upload')?.click()}
                        className="text-sm font-medium text-[#00ADEE] hover:text-[#0094CC]"
                      >
                        Upload Avatar
                      </button>
                      <p className="text-xs text-gray-500 mt-2">Square image, min 200x200px, max 5MB</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload('avatar', e)}
                    className="hidden"
                    id="avatar-upload"
                  />
                </div>
                {errors.avatar && <p className="text-red-500 text-xs mt-1">{errors.avatar}</p>}
              </div>

              {/* Service Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Service Image</label>
                <div className={`flex flex-col items-center p-6 border-2 border-dashed rounded-lg hover:border-[#00ADEE] transition-colors ${
                  errors.serviceImage ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}>
                  {formData.serviceImage ? (
                    <div className="flex flex-col items-center">
                      <Image
                        src={formData.serviceImage} 
                        alt="Service preview" 
                        width={120}
                        height={80}
                        className="w-28 h-18 object-cover rounded border-4 border-white shadow-lg mb-4"
                      />
                      <button
                        type="button"
                        onClick={() => document.getElementById('service-image-upload')?.click()}
                        className="text-sm text-[#00ADEE] hover:text-[#0094CC] font-medium"
                      >
                        Change Image
                      </button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <button
                        type="button"
                        onClick={() => document.getElementById('service-image-upload')?.click()}
                        className="text-sm font-medium text-[#00ADEE] hover:text-[#0094CC]"
                      >
                        Upload Service Image
                      </button>
                      <p className="text-xs text-gray-500 mt-2">Shown in "View" popup, max 5MB</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload('serviceImage', e)}
                    className="hidden"
                    id="service-image-upload"
                  />
                </div>
                {errors.serviceImage && <p className="text-red-500 text-xs mt-1">{errors.serviceImage}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 bg-gray-50 flex justify-end gap-4 border-t border-gray-200 rounded-b-xl">
          <button
            onClick={handleClose}
            disabled={isSaving}
            className="px-6 py-3 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:border-transparent transition-all disabled:opacity-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSaving}
            className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#00ADEE] hover:bg-[#0094CC] focus:outline-none focus:ring-2 focus:ring-[#00ADEE] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                {isEdit ? 'Saving Changes...' : 'Adding Therapist...'}
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                {isEdit ? 'Save Changes' : 'Add Therapist'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TherapistFormModal;