"use client";

import { ROUTES } from "@/constants/routes";
import useMediaDevices from "@/hooks/useMediaDevices";
import { useStartInterview } from "@/hooks/useStartInterview";
import { InterviewLobbyContentStyled } from "@/styles/StyledComponents/InterviewLobbyContentStyled";
import {
  IInterviewDetails,
  IInterviewDetailsResponse,
} from "@/typescript/interface/interview.interface";
import MuteIcon from "@/ui/Icons/MuteIcon";
import RobotIcon from "@/ui/Icons/RobotIcon";
import UnmuteIcon from "@/ui/Icons/UnmuteIcon";
import VideoOffIcon from "@/ui/Icons/VideoOffIcon";
import VideoOnIcon from "@/ui/Icons/VideoOnIcon";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import MicNoneRoundedIcon from "@mui/icons-material/MicNoneRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import VolumeUpOutlinedIcon from "@mui/icons-material/VolumeUpOutlined";
import WifiRoundedIcon from "@mui/icons-material/WifiRounded";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

interface IInterviewLobbyContentProps {
  interviewDetails: IInterviewDetails;
}

const getInitials = (fullName?: string): string => {
  if (!fullName?.trim()) return "C";

  const parts = fullName.trim().split(/\s+/);

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
};

const InterviewLobbyContent = ({
  interviewDetails,
}: IInterviewLobbyContentProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  // Interview details
  const {
    name: candidateName,
    duration: durationMinutes,
    interview_id,
    status,
  } = interviewDetails;

  // Media devices hook
  const {
    videoRef,
    isMute,
    isVideoOn,
    isLoading,
    isReady,
    error,
    handleMute,
    handleCamera,
  } = useMediaDevices();

  // Start Interview mutation
  const {
    mutate,
    isPending,
    isError: isStartError,
    error: startError,
    isSuccess,
  } = useStartInterview(interview_id);

  // Check whether interview can be started
  const canStartInterview =
    isReady &&
    !isLoading &&
    isVideoOn &&
    !isMute &&
    !error &&
    status === "pending" &&
    !isPending &&
    !isSuccess;

  // Start Interview handler
  const handleStartInterview = () => {
    if (!canStartInterview) return;

    mutate(undefined, {
      onSuccess: (response) => {
        queryClient.setQueryData<IInterviewDetailsResponse>(
          ["interview-details", interview_id],
          (oldData: IInterviewDetailsResponse | undefined) => {
            if (!oldData) return oldData;

            return {
              ...oldData,
              data: {
                ...oldData.data,
                status: response.data.status,
                started_at: response.data.started_at,
                ends_at: response.data.ends_at,
              },
            };
          },
        );

        router.replace(ROUTES.interview_room);
      },
    });
  };

  // Camera preview status
  const previewStatusText = error
    ? "Device Unavailable"
    : isLoading
      ? "Connecting..."
      : isVideoOn
        ? "Camera On"
        : "Camera Off";

  const previewDotClass = error
    ? "statusDot isError"
    : isLoading || !isVideoOn
      ? "statusDot isWarning"
      : "statusDot";

  // Camera readiness status
  const cameraStatusText = isLoading
    ? "Checking..."
    : error || !isReady
      ? "Unavailable"
      : isVideoOn
        ? "On"
        : "Off";

  const cameraStatusClass = isLoading
    ? "readinessStatus isMuted"
    : error || !isReady
      ? "readinessStatus isError"
      : isVideoOn
        ? "readinessStatus"
        : "readinessStatus isWarning";

  // Microphone readiness status
  const micStatusText = isLoading
    ? "Checking..."
    : error || !isReady
      ? "Unavailable"
      : isMute
        ? "Muted"
        : "Active";

  const micStatusClass = isLoading
    ? "readinessStatus isMuted"
    : error || !isReady
      ? "readinessStatus isError"
      : isMute
        ? "readinessStatus isWarning"
        : "readinessStatus";

  const showCameraPreview = isReady && isVideoOn && !isLoading && !error;

  return (
    <InterviewLobbyContentStyled>
      <Box className="lobbyFrame">
        {/* Header Section */}
        <Box component="header" className="lobbyHeader">
          <Box className="brandGroup">
            <Box className="brandIconBox" aria-hidden="true">
              <RobotIcon className="brandIcon" />
            </Box>

            <Box className="brandTextGroup">
              <Typography className="brandName">Interview IQ</Typography>

              <Typography component="h1" className="lobbyTitle">
                Pre-Interview Lobby
              </Typography>
            </Box>
          </Box>

          <Typography className="headerInstruction">
            Review your session details and confirm your audio &amp; video setup
            before joining the AI interview room.
          </Typography>
        </Box>

        {/* Main Two-Column Section */}
        <Grid container spacing={{ xs: 2.5, md: 3 }} className="lobbyMainGrid">
          {/* Left Section — Camera Preview */}
          <Grid size={{ xs: 12, lg: 7 }} className="previewColumn">
            <Box
              component="section"
              className="cameraPreviewCard"
              aria-label="Camera preview"
            >
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="liveCameraVideo"
                hidden={!showCameraPreview}
              />

              <Box className="previewStatusPill">
                <Box className={previewDotClass} aria-hidden="true" />

                <Typography className="statusText">
                  {previewStatusText}
                </Typography>
              </Box>

              {!showCameraPreview && (
                <Box className="avatarPlaceholderBox">
                  <Avatar className="candidateAvatar">
                    {getInitials(candidateName)}
                  </Avatar>

                  <Typography className="previewPlaceholderTitle">
                    {error
                      ? "Camera & microphone unavailable"
                      : isLoading
                        ? "Connecting camera..."
                        : !isReady
                          ? "Devices unavailable"
                          : "Camera is off"}
                  </Typography>

                  <Typography className="previewPlaceholderSubtext">
                    {error ??
                      (isLoading
                        ? "Requesting camera and microphone permissions"
                        : !isReady
                          ? "Check your device permissions"
                          : "Turn on your camera to preview your video")}
                  </Typography>
                </Box>
              )}

              <Typography className="candidateNameBadge">
                {candidateName}
              </Typography>

              {/* Camera and Microphone Controls */}
              <Box
                className="previewControlsBar"
                role="group"
                aria-label="Device preview controls"
              >
                <IconButton
                  disableRipple
                  className={`previewControlBtn ${isMute ? "isOff" : ""}`}
                  aria-label={isMute ? "Unmute microphone" : "Mute microphone"}
                  disabled={isLoading || !isReady || isPending || isSuccess}
                  onClick={handleMute}
                >
                  {isMute ? (
                    <MuteIcon className="controlIcon" />
                  ) : (
                    <UnmuteIcon className="controlIcon" />
                  )}
                </IconButton>

                <IconButton
                  disableRipple
                  className={`previewControlBtn ${!isVideoOn ? "isOff" : ""}`}
                  aria-label={isVideoOn ? "Turn off camera" : "Turn on camera"}
                  disabled={isLoading || !isReady || isPending || isSuccess}
                  onClick={handleCamera}
                >
                  {isVideoOn ? (
                    <VideoOnIcon className="controlIcon" />
                  ) : (
                    <VideoOffIcon className="controlIcon" />
                  )}
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Right Section — Interview Information */}
          <Grid size={{ xs: 12, lg: 5 }} className="infoColumn">
            <Box component="section" className="infoPanel">
              <Stack spacing={2.25}>
                <Box className="infoHeader">
                  <Typography component="h2" className="readyHeading">
                    Ready to start your interview?
                  </Typography>

                  <Typography className="readySubtext">
                    Your timed session will begin when you click Start
                    Interview.
                  </Typography>
                </Box>

                {/* Candidate Details */}
                <Box className="detailsCard">
                  <Box className="detailRow">
                    <Typography className="detailLabel">
                      <PersonOutlineRoundedIcon fontSize="small" />
                      Candidate
                    </Typography>

                    <Typography className="detailValue">
                      {candidateName}
                    </Typography>
                  </Box>

                  <Box className="detailRow">
                    <Typography className="detailLabel">
                      <AccessTimeRoundedIcon fontSize="small" />
                      Duration
                    </Typography>

                    <Typography className="detailValue">
                      {durationMinutes} min
                    </Typography>
                  </Box>

                  <Box className="detailRow">
                    <Typography className="detailLabel">
                      <VerifiedUserOutlinedIcon fontSize="small" />
                      Session Status
                    </Typography>

                    <Chip
                      label="Verified"
                      size="small"
                      className="verifiedChip"
                    />
                  </Box>
                </Box>

                {/* Device Readiness Status */}
                <Box className="readinessList">
                  <Box className="readinessItem">
                    <Box className="readinessLeft">
                      <Box className="readinessIconWrap" aria-hidden="true">
                        <VideocamOutlinedIcon fontSize="small" />
                      </Box>

                      <Typography className="readinessTitle">Camera</Typography>
                    </Box>

                    <Typography className={cameraStatusClass}>
                      {error || !isReady || !isVideoOn ? (
                        <ErrorOutlineRoundedIcon fontSize="small" />
                      ) : (
                        <CheckCircleOutlineRoundedIcon fontSize="small" />
                      )}

                      {cameraStatusText}
                    </Typography>
                  </Box>

                  <Box className="readinessItem">
                    <Box className="readinessLeft">
                      <Box className="readinessIconWrap" aria-hidden="true">
                        <MicNoneRoundedIcon fontSize="small" />
                      </Box>

                      <Typography className="readinessTitle">
                        Microphone
                      </Typography>
                    </Box>

                    <Typography className={micStatusClass}>
                      {error || !isReady || isMute ? (
                        <ErrorOutlineRoundedIcon fontSize="small" />
                      ) : (
                        <CheckCircleOutlineRoundedIcon fontSize="small" />
                      )}

                      {micStatusText}
                    </Typography>
                  </Box>
                </Box>
              </Stack>

              {/* Start Interview Action */}
              <Box className="startActionBox">
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  className="startButton"
                  disabled={!canStartInterview}
                  loading={isPending}
                  onClick={handleStartInterview}
                >
                  {isPending
                    ? "Starting Interview..."
                    : isSuccess
                      ? "Interview Started"
                      : "Start Interview"}
                </Button>

                {/* Device validation message */}
                {!isLoading &&
                  !isPending &&
                  !isSuccess &&
                  status === "pending" &&
                  !canStartInterview && (
                    <Typography
                      sx={{
                        display: "block",
                        marginTop: "5px",
                        textAlign: "center",
                      }}
                      variant="caption"
                    >
                      Please enable your camera and microphone before starting
                      the interview.
                    </Typography>
                  )}

                {/* Start Interview API Error */}
                {isStartError && (
                  <Typography variant="body2" color="error" role="alert">
                    {startError?.message || "Unable to start interview"}
                  </Typography>
                )}

                {/* Start Interview Success */}
                {isSuccess && (
                  <Typography
                    variant="body2"
                    color="success.main"
                    role="status"
                  >
                    Interview started successfully.
                  </Typography>
                )}

                {/* Interview Status Validation */}
                {status !== "pending" && !isSuccess && (
                  <Typography variant="body2" color="warning.main">
                    This interview is no longer pending.
                  </Typography>
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Footer / Preparation Instructions */}
        <Box component="footer" className="lobbyFooter">
          <Typography className="footerTip">
            <VolumeUpOutlinedIcon fontSize="small" className="footerIcon" />
            Ensure your camera and microphone are working properly and find a
            quiet environment.
          </Typography>

          <Typography className="footerTip">
            <WifiRoundedIcon fontSize="small" className="footerIcon" />
            Use a stable internet connection for an uninterrupted interview
            experience.
          </Typography>
        </Box>
      </Box>
    </InterviewLobbyContentStyled>
  );
};

export default InterviewLobbyContent;
