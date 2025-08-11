export type TService = {
  title: string;
  desc: string;
  bgColor: string;
};

export type TOrganizationalService = {
  title: string;
  bgColor: string;
};

export type TApproach = {
  title: string;
  desc: string;
};

export type IMenulist = {
  name: string;
  href: string;
};

export type AssessmentItem = {
  text: string;
  bgColor: string;
};

export type ICategory = {
  name: string;
  slug: string;
};

export interface Therapist {
  id: number;
  name: string;
  title: string;
  specialty: string;
  image: string;
  serviceImage?: string;
  price: string;
  rating: string;
  category: ICategory;
  experience: string;
  location?: string;
  reviews?: number;
  totalReviews?: number;
  time?: string;
  serviceCategories: string[];
}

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
