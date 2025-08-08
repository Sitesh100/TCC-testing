import { Therapist } from "@/types";

export const therapists: Therapist[] = [
  {
    id: 1,
    name: "Sabina Jahan",
    title: "PhD Fellow",
    specialty: "Clinical Psychologist",
    image: "/therapists/Sabiha.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Psychotherapy",
      slug: "psychotherapy",
    },
    experience: "5+ years",
    location: "Dhaka",
    reviews: 4.8,
    totalReviews: 127,
  },
  {
    id: 2,
    name: "Sowmic",
    title: "Tabassum Inshira",
    specialty: "And Clinical Psychologist",
    image: "/therapists/sowmic.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Psychotherapy",
      slug: "psychotherapy",
    },
    experience: "7+ years",
    location: "Dhaka",
    reviews: 4.9,
    totalReviews: 89,
  },
  {
    id: 3,
    name: "Tasmin Rahman ",
    title: "Nira",

    specialty: "And Clinical Psychologist",
    image: "/therapists/Tasnim.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Psychotherapy",
      slug: "psychotherapy",
    },
    experience: "8+ years",
    location: "Chittagong",
    reviews: 4.7,
    totalReviews: 203,
  },
  {
    id: 4,
    name: "Md Zaveed Bin",
    title: "Alam",
    specialty: "And Clinical Psychologist",
    image: "/therapists/Zayeed.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Single Session Therapy (SST)",
      slug: "single-session-therapy",
    },
    experience: "6+ years",
    location: "Dhaka",
    reviews: 4.6,
    totalReviews: 156,
  },
  {
    id: 5,
    name: "Zahara",
    title: "Perveen",
    specialty: "Clinical Psychologist",
    image: "/therapists/Praveen.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Support Groups",
      slug: "support-groups",
    },
    experience: "4+ years",
    location: "Sylhet",
    reviews: 4.8,
    totalReviews: 94,
  },
  {
    id: 6,
    name: "Rubina",
    title: "Jahan",
    specialty: "Clinical Psychologist",
    image: "/therapists/Rubina.svg",
    price: "3000-4000 BDT",
    rating: "90-95 minutes",
    category: {
      name: "Specialized Care Units",
      slug: "specialized-care-units",
    },
    experience: "9+ years",
    location: "Dhaka",
    reviews: 4.9,
    totalReviews: 312,
  },
];

export const therapistCategory: { name: string; slug: string }[] = [
  {
    name: "All",
    slug: "all",
  },
  {
    name: "Psychotherapy Assessment",
    slug: "psychotherapy-assessment",
  },
  {
    name: "⁠Individual Psychotherapy",
    slug: "individual-psychotherapy",
  },
  {
    name: "⁠Couple & Family Therapy",
    slug: "couple-&-family-therapy",
  },
  {
    name: "⁠Psychiatric Consultations",
    slug: "psychiatric-consultations",
  },
];

// Therapist Dropdown-

// 1.⁠ ⁠All

// 2.⁠ ⁠Psychological Assessment

// 3.⁠ ⁠Individual Psychotherapy

// 4.⁠ ⁠Couple & Family Therapy

// 5.⁠ ⁠Psychiatric Consultations
