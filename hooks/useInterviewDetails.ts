import { getInterviewDetails } from "@/api/functions/interview.api";
import { useQuery } from "@tanstack/react-query";

export const useInterviewDetails = (
  interviewId: string,
  isSessionValid: boolean,
) => {
  return useQuery({
    queryKey: ["interview-details", interviewId],
    queryFn: () => getInterviewDetails(interviewId),
    enabled: !!interviewId && isSessionValid,
    retry: false,
  });
};
