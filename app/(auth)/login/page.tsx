"use client";

import AuthWrapper from "@/components/AuthWrapper/AuthWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/CustomSelect/CustomSelect";
import { Box, Button, Grid, MenuItem, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";

const Login = () => {
  return (
    <AuthWrapper>
      <Box className="contentBox">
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
            <Button LinkComponent={Link} href="/interview-room">
              Start Interview
            </Button>
          </Grid>
        </Grid>
      </Box>
    </AuthWrapper>
  );
};

export default Login;
