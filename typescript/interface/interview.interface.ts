export interface IInterviewSetupRequest {
  name: string;
  email: string;
  duration: number;
  resume: File;
}

export interface IInterviewSetupResponse {
  message: string;
}