export const endPoint = {
  interview: {
    setup: "/interviews/setup",
    details: (interviewId: string) => `/interviews/${interviewId}`,
    verify: (interviewId: string) => `/interviews/${interviewId}/verify`,
    start: (interviewId: string) => `/interviews/${interviewId}/start`,
  },
} as const;
