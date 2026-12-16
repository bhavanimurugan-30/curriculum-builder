
import { useQuery } from "@tanstack/react-query";

import { getConcepts } from "../services/courseServices";

export const conceptKeys = {
  all: ["concepts"] as const,
};

export const useConcepts = () => {
  return useQuery({
    queryKey: conceptKeys.all,
    queryFn: getConcepts,
  });
};
