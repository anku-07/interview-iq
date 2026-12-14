"use client";

import AuthWrapper from "@/components/AuthWrapper/AuthWrapper";
import { ROUTES } from "@/constants/routes";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/CustomSelect/CustomSelect";
import { Grid, Typography, MenuItem, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";

const InterviewSetup = () => {
  const router = useRouter();

  const handleStartInterview = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(ROUTES.interview_room);
  };

  return (
    <AuthWrapper>
      <form onSubmit={handleStartInterview} className="contentBox">
        <Grid container spacing={{ md: 3, xs: 2 }}>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Name
            </Typography>
            <InputFieldCommon placeholder="Enter Full Name" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Email
            </Typography>
            <InputFieldCommon placeholder="Enter Email" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography
              id="interview-duration-label"
              variant="body1"
              className="labelTxt"
            >
              Interview Duration
            </Typography>
            <CustomSelect labelId="interview-duration-label" defaultValue={10}>
              <MenuItem value={5}>5 Min</MenuItem>
              <MenuItem value={10}>10 Min</MenuItem>
              <MenuItem value={15}>15 Min</MenuItem>
            </CustomSelect>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Upload Your CV
            </Typography>
            <InputFieldCommon placeholder="Enter Email" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Button type="submit">Start Interview</Button>
          </Grid>
        </Grid>
      </form>
    </AuthWrapper>
  );
};

export default InterviewSetup;
