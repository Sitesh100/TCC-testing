import { Therapist, TherapistApiResponse } from "@/types";
import {
  fetchTherapists,
  fetchTherapistsByCategory,
} from "@/services/therapist";

const transformTherapistData = (apiData: TherapistApiResponse): Therapist => {
  const priceString = apiData.price.max
    ? `৳${apiData.price.min} - ৳${apiData.price.max}`
    : `৳${apiData.price.min}`;

  return {
    id: apiData.id,
    name: apiData.name,
    title: apiData.specialty.name,
    specialty: apiData.specialty.name,
    image: apiData.avatar,
    serviceImage: apiData.serviceImage,
    price: priceString,
    rating: `${apiData.time} min`,
    experience: apiData.experience,
    serviceCategories: apiData.serviceCategories,

    category: {
      name: apiData.specialty.name,
      slug: apiData.specialty.slug,
    },
    time: apiData.time,
  };
};

export const getTherapists = async (
  category?: string
): Promise<Therapist[]> => {
  try {
    let apiData: TherapistApiResponse[];

    if (category && category !== "all") {
      apiData = await fetchTherapistsByCategory(category);
    } else {
      apiData = await fetchTherapists();
    }

    const transformedData = apiData.map(transformTherapistData);

    return transformedData;
  } catch (error) {
    console.error("Error in getTherapists:", error);

    return [];
  }
};
