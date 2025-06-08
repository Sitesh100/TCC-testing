import { useEffect, useState } from "react";
import { Assessment } from "@/types/assessment";

export function useAssessments() {
  const [data, setData] = useState<Assessment[] | null>(null);

  useEffect(() => {
    fetch("/data/assessments.json", {
      cache: "force-cache",
    })
      .then((res) => res.json())
      .then((json) => {
        setData(json);
      });
  }, []);

  return data;
}
