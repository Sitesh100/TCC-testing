
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export interface TherapistApiResponse {
  id: number;
  name: string;
  specialty: {
    name: string;
    slug: string;
  };
  serviceCategories: string[];
  avatar: string;
  serviceImage: string;
  price: {
    min: number;
    max: number | null;
  };
  time: string;
  experience: string;
}

export interface ApiResponse {
  data: TherapistApiResponse[];
}

export const fetchTherapists = async (): Promise<TherapistApiResponse[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/therapists`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Ensure fresh data
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch therapists: ${response.status}`);
    }

    const result: ApiResponse = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching therapists:', error);
    throw error;
  }
};

export const fetchTherapistsByCategory = async (category: string): Promise<TherapistApiResponse[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/therapists/${category}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch therapists by category: ${response.status}`);
    }

    const result: ApiResponse = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching therapists by category:', error);
    throw error;
  }
};