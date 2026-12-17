"use client";

import { ROUTES } from "@/constants/routes";
import { useInterviewDetails } from "@/hooks/useInterviewDetails";
import { useVerifyInterviewSession } from "@/hooks/useVerifyInterviewSession";
import { InterviewLobbyUIStyled } from "@/styles/StyledComponents/InterviewLobbyUIStyled";
import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import InterviewLobbyContent from "./InterviewLobbyContent";

interface IInterviewLobbyProps {
  interviewId: string;
}

const InterviewLobbyUI = ({ interviewId }: IInterviewLobbyProps) => {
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

  const interviewStatus = interviewDetails?.data?.status;

  // Redirect invalid session
  useEffect(() => {
    if (isInvalidSession) {
      router.replace(ROUTES.interview_setup);
    }
  }, [isInvalidSession, router]);

  // Redirect based on interview status
  useEffect(() => {
    if (!isSessionValid || isInvalidSession || isDetailsError) return;

    if (interviewStatus === "in_progress") {
      router.replace(ROUTES.interview_room);
    }

    if (interviewStatus === "completed") {
      router.replace(ROUTES.feedback);
    }
  }, [
    interviewStatus,
    isSessionValid,
    isInvalidSession,
    isDetailsError,
    router,
  ]);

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

  // Only pending interviews can access the lobby
  if (interviewStatus !== "pending") {
    return null;
  }

  return (
    <InterviewLobbyUIStyled>
      <InterviewLobbyContent interviewDetails={interviewDetails.data} />
    </InterviewLobbyUIStyled>
  );
};

export default InterviewLobbyUI;
