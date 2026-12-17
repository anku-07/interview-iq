import {
  IInterviewDetailsResponse,
  IInterviewSetupRequest,
  IInterviewSetupResponse,
  IInterviewStartResponse,
} from "@/typescript/interface/interview.interface";
import axiosInstance from "../axiosInstance";
import { endPoint } from "../endpoints";

export const interviewSetup = async (data: IInterviewSetupRequest) => {
  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("duration", String(data.duration));
    formData.append("resume", data.resume);

    const response = await axiosInstance.post<IInterviewSetupResponse>(
      endPoint.interview.setup,
      formData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyInterviewSession = async (interviewId: string) => {
  try {
    const response = await axiosInstance.post(
      endPoint.interview.verify(interviewId),
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getInterviewDetails = async (interviewId: string) => {
  try {
    const response = await axiosInstance.get<IInterviewDetailsResponse>(
      endPoint.interview.details(interviewId),
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const startInterview = async (interviewId: string) => {
  try {
    const response = await axiosInstance.post<IInterviewStartResponse>(
      endPoint.interview.start(interviewId),
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};
