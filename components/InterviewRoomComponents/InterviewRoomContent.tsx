"use client";

import { ROUTES } from "@/constants/routes";
import useMediaDevices from "@/hooks/useMediaDevices";
import { InterviewRoomContentStyled } from "@/styles/StyledComponents/InterviewRoomUIStyled";
import { IInterviewDetails } from "@/typescript/interface/interview.interface";
import CallIcon from "@/ui/Icons/CallIcon";
import MuteIcon from "@/ui/Icons/MuteIcon";
import RobotIcon from "@/ui/Icons/RobotIcon";
import UnmuteIcon from "@/ui/Icons/UnmuteIcon";
import VideoOffIcon from "@/ui/Icons/VideoOffIcon";
import VideoOnIcon from "@/ui/Icons/VideoOnIcon";
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

interface IInterviewRoomContentProps {
  interviewDetails: IInterviewDetails;
}

const InterviewRoomContent = ({
  interviewDetails,
}: IInterviewRoomContentProps) => {
  const router = useRouter();

  const { name, duration } = interviewDetails;

  const {
    videoRef,
    isMute,
    isVideoOn,
    isLoading,
    isReady,
    error,
    handleMute,
    handleCamera,
    stopMedia,
  } = useMediaDevices();

  const handleEndInterview = () => {
    stopMedia();
    router.push(ROUTES.feedback);
  };

  return (
    <InterviewRoomContentStyled>
      <Box className="roomFrame">
        <Stack component="header" direction="row" className="headerBox">
          <Stack className="titleBox">
            <i className="robotIconBox" aria-hidden="true">
              <RobotIcon className="robotIcon" />
            </i>
            <Typography
              component="h1"
              variant="body1"
              className="interviewTitle"
            >
              AI Interview
            </Typography>
          </Stack>
          <Stack className="statusBox">
            <Typography variant="body1" className="statusLabel">
              Session time
            </Typography>
            <Typography variant="body1" className="statusTime">
              {String(duration).padStart(2, "0")} : 00
            </Typography>
          </Stack>
        </Stack>

        <Box className="videoGridBox">
          <Grid container spacing={{ xs: 2, md: 3 }} className="videoGrid">
            <Grid size={{ xs: 12, md: 6 }} className="aiVideoColumn">
              <Box
                component="section"
                className="aiVideoBox"
                aria-label="AI interviewer"
              >
                <Box className="interviewerAvatar" aria-hidden="true">
                  <RobotIcon className="interviewerIcon" />
                </Box>
                <Typography className="participantLabel">
                  AI interviewer
                </Typography>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} className="cameraVideoColumn">
              <Box
                component="section"
                className="cameraVideoBox"
                aria-label="Your video"
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="liveCameraVideo"
                  hidden={!isVideoOn}
                />

                {!isVideoOn && (
                  <Stack className="cameraPlaceholder">
                    <Box className="cameraPlaceholderIcon" aria-hidden="true">
                      <VideoOffIcon className="cameraPreviewIcon" />
                    </Box>

                    <Typography className="cameraPlaceholderText">
                      {error ??
                        (isLoading ? "Connecting camera..." : "Camera is off")}
                    </Typography>
                  </Stack>
                )}

                <Typography className="participantLabel">
                  {name} (You)
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box className="actionBox" role="group" aria-label="Call controls">
          <Box className="controlGroup" role="group" aria-label="Microphone">
            <IconButton
              disableRipple
              className="unmuteButton"
              aria-label={isMute ? "Unmute microphone" : "Mute microphone"}
              disabled={isLoading || !isReady}
              onClick={handleMute}
            >
              {isMute ? (
                <MuteIcon className="muteIcon" />
              ) : (
                <UnmuteIcon className="unmuteIcon" />
              )}
            </IconButton>
          </Box>
          <Box className="controlGroup" role="group" aria-label="Camera">
            <IconButton
              disableRipple
              className="videoOnButton"
              aria-label={isVideoOn ? "Turn off camera" : "Turn on camera"}
              disabled={isLoading || !isReady}
              onClick={handleCamera}
            >
              {isVideoOn ? (
                <VideoOnIcon className="videoOnIcon" />
              ) : (
                <VideoOffIcon className="videoOffIcon" />
              )}
            </IconButton>
          </Box>
          <IconButton
            disableRipple
            className="callButton"
            aria-label="End call"
            onClick={handleEndInterview}
          >
            <CallIcon className="callIcon" />
          </IconButton>
        </Box>
      </Box>
    </InterviewRoomContentStyled>
  );
};

export default InterviewRoomContent;
