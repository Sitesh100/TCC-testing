"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { therapistCategory } from "@/constants/therapist";
import { useRouter } from "next/navigation";

const FilterAction = () => {

    const router = useRouter();

    const handleCategoryChange = (value: string) => {
        console.log("Selected category:", value);
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.set("category", value);
        router.push(`/therapists?${searchParams.toString()}`);
    };


    return (
        <Select onValueChange={handleCategoryChange}>
            <SelectTrigger className="md:w-[280px] sm:w-[218px] w-[209px]">
                <SelectValue placeholder="Select Therapist" />
            </SelectTrigger>
            <SelectContent>
                {therapistCategory?.map((option, index) => (
                    <SelectItem key={index} value={option?.slug}>
                        {option?.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default FilterAction;