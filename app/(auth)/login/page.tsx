"use client";

import AuthWrapper from "@/components/AuthWrapper/AuthWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import { Box, Button, Grid, Typography } from "@mui/material";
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
            <Typography variant="body1" className="labelTxt">
              Upload Your CV
            </Typography>
            <InputFieldCommon placeholder="Enter Email" />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Button LinkComponent={Link} href="">Start Interview</Button>
          </Grid>
        </Grid>
      </Box>
    </AuthWrapper>
  );
};

export default Login;
