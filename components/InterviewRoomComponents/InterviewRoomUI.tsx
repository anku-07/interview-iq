"use client";

import useMediaDevices from "@/hooks/useMediaDevices";
import { InterviewRoomUIStyled } from "@/styles/StyledComponents/InterviewRoomUIStyled";
import CallIcon from "@/ui/Icons/CallIcon";
import MuteIcon from "@/ui/Icons/MuteIcon";
import RobotIcon from "@/ui/Icons/RobotIcon";
import UnmuteIcon from "@/ui/Icons/UnmuteIcon";
import VideoOffIcon from "@/ui/Icons/VideoOffIcon";
import VideoOnIcon from "@/ui/Icons/VideoOnIcon";
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const InterviewRoomUI = () => {
  const router = useRouter();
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
    router.push("/feedback");
  };

  return (
    <InterviewRoomUIStyled as="main" className="interviewRoom">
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
              10:10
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
                  style={{
                    visibility: isVideoOn ? "visible" : "hidden",
                  }}
                />

                {!isVideoOn && (
                  <Stack className="cameraPlaceholder">
                    <Box className="cameraPlaceholderIcon" aria-hidden="true">
                      <VideoOffIcon className="cameraPreviewIcon" />
                    </Box>

                    <Typography className="cameraPlaceholderText">
                      {isLoading ? "Connecting camera..." : "Camera is off"}
                    </Typography>
                  </Stack>
                )}

                <Typography className="participantLabel">You</Typography>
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
    </InterviewRoomUIStyled>
  );
};

export default InterviewRoomUI;
