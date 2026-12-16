export interface IInterviewSetupRequest {
  name: string;
  email: string;
  duration: number;
  resume: File;
}

export interface IInterviewSetupResponse {
  message: string;
}
export interface IResumeDetails {
  filename: string;
  content_type: string;
  size: number;
}

export interface IInterviewDetails {
  name: string;
  email: string;
  duration: number;
  interview_id: string;
  status: string;
  resume: IResumeDetails;
  created_at: string;
  started_at: string | null;
  ends_at: string | null;
  completed_at: string | null;
}

export interface IInterviewDetailsResponse {
  success: boolean;
  message: string;
  data: IInterviewDetails;
}

