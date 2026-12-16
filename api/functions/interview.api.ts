import {
  IInterviewSetupRequest,
  IInterviewSetupResponse,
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
