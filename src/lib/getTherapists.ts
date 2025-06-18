import { therapists } from "@/constants/therapist";

export async function getTherapists(category: string) {
  if (!category || category === "all") return therapists;

  return therapists.filter((t) => t.category.slug === category);
}
