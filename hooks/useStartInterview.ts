import { startInterview } from "@/api/functions/interview.api";
import { useMutation } from "@tanstack/react-query";

export const useStartInterview = (interviewId: string) => {
  return useMutation({
    mutationFn: () => startInterview(interviewId),
  });
};
