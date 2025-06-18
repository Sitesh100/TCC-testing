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

// Define the Therapist interface
export interface Therapist {
  id: number;
  name: string;
  title: string;
  // subTitle: string;
  specialty: string;
  image: string;
  price: string;
  rating: string;
  category: ICategory;
  experience: string;
  location: string;
  reviews: number;
  totalReviews: number;
}
