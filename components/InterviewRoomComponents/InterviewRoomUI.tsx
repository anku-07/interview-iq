"use client";

import { useVerifyInterviewSession } from "@/hooks/useVerifyInterviewSession";
import { InterviewRoomUIStyled } from "@/styles/StyledComponents/InterviewRoomUIStyled";

import { useRouter } from "next/navigation";
import InterviewRoomContent from "./InterviewRoomContent";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import { ROUTES } from "@/constants/routes";
import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useInterviewDetails } from "@/hooks/useInterviewDetails";

interface IInterviewRoomUIProps {
  interviewId: string;
}

const InterviewRoomUI = ({ interviewId }: IInterviewRoomUIProps) => {
  const router = useRouter();

  // Verify Session API
  const {
    data: verifyData,
    isPending: isVerifyPending,
    isError: isVerifyError,
    error: verifyError,
    refetch: refetchVerify,
  } = useVerifyInterviewSession(interviewId);

  // Session validation
  const isSessionValid = !isVerifyError && verifyData?.data?.is_valid === true;

  // Interview Details API
  const {
    data: interviewDetails,
    isPending: isDetailsPending,
    isError: isDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useInterviewDetails(interviewId, isSessionValid);

  // Unauthorized error checking
  const isUnauthorized =
    (isAxiosError(verifyError) && verifyError.response?.status === 401) ||
    (isAxiosError(detailsError) && detailsError.response?.status === 401);

  const isInvalidSession =
    isUnauthorized || verifyData?.data?.is_valid === false;

  // Redirect invalid session
  useEffect(() => {
    if (isInvalidSession) {
      router.replace(ROUTES.interview_setup);
    }
  }, [isInvalidSession, router]);

  useEffect(() => {
    if (!interviewDetails?.data) return;

    const status = interviewDetails.data.status;

    if (status === "pending") {
      router.replace(ROUTES.interview_lobby);
    }

    if (status === "completed") {
      router.replace(ROUTES.feedback);
    }
  }, [interviewDetails, router]);

  // Verify loading state
  if (isVerifyPending || isInvalidSession) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
        }}
      >
        <CircularProgress />
        <Typography>Verifying interview session...</Typography>
      </Stack>
    );
  }

  if (isVerifyError || verifyData?.data?.is_valid !== true) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
        }}
      >
        <Typography color="error">
          Unable to verify interview session
        </Typography>

        <Button onClick={() => refetchVerify()}>Try Again</Button>
      </Stack>
    );
  }

  // Interview details loading state
  if (isDetailsPending) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
        }}
      >
        <CircularProgress />
        <Typography>Loading interview details...</Typography>
      </Stack>
    );
  }

  // Interview details error state
  if (isDetailsError || !interviewDetails) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
        }}
      >
        <Typography color="error">Unable to load interview details</Typography>

        <Button onClick={() => refetchDetails()}>Try Again</Button>
      </Stack>
    );
  }

  if (interviewDetails.data.status !== "in_progress") {
    return null;
  }

  return (
    <InterviewRoomUIStyled as="main" className="interviewRoom">
      <InterviewRoomContent interviewDetails={interviewDetails.data} />
    </InterviewRoomUIStyled>
  );
};

export default InterviewRoomUI;
