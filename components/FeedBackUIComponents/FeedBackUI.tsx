"use client";

import { ROUTES } from "@/constants/routes";
import { FeedBackUIStyled } from "@/styles/StyledComponents/FeedBackUIStyled";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import SpeakerNotesOffOutlinedIcon from "@mui/icons-material/SpeakerNotesOffOutlined";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";

const FeedBackUI = () => {
  return (
    <FeedBackUIStyled as="main" className="feedbackPage">
      <Box className="feedbackFrame">
        <Box component="header" className="feedbackHeader">
          <Box className="feedbackHeaderIcon" aria-hidden="true">
            <AssignmentOutlinedIcon className="reportIcon" />
          </Box>
          <Typography component="h1" className="feedbackTitle">
            Interview feedback
          </Typography>
        </Box>

        <Box className="feedbackContent">
          <Box className="durationBox">
            <AccessTimeRoundedIcon
              className="durationIcon"
              aria-hidden="true"
            />
            <Box component="dl" className="durationDetails">
              <Typography component="dt" className="durationLabel">
                Interview duration
              </Typography>
              <Typography component="dd" className="durationValue">
                Unavailable
              </Typography>
            </Box>
          </Box>

          <Box className="feedbackEmptyState">
            <Box className="emptyStateIconBox" aria-hidden="true">
              <SpeakerNotesOffOutlinedIcon className="emptyStateIcon" />
            </Box>
            <Typography component="h2" className="emptyStateTitle">
              No feedback available
            </Typography>
          </Box>
        </Box>

        <Box component="footer" className="feedbackActions">
          <Button
            LinkComponent={Link}
            href={ROUTES.interview_setup}
            className="startAgainButton"
            endIcon={<ArrowForwardRoundedIcon className="startAgainIcon" />}
          >
            Start Again
          </Button>
        </Box>
      </Box>
    </FeedBackUIStyled>
  );
};

export default FeedBackUI;
