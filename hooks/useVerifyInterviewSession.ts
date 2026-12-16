import { verifyInterviewSession } from "@/api/functions/interview.api";
import { useQuery } from "@tanstack/react-query";

export const useVerifyInterviewSession = (interviewId: string) => {
  return useQuery({
    queryKey: ["verify-interview-session", interviewId],
    queryFn: () => verifyInterviewSession(interviewId),
    enabled: !!interviewId,
    retry: false,
  });
};
