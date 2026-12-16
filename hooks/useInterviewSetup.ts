import { interviewSetup } from "@/api/functions/interview.api";
import { useMutation } from "@tanstack/react-query";

export const useInterviewSetup = () => {
  return useMutation({
    mutationFn: interviewSetup,
  });
};
